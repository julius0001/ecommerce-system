from django.shortcuts import render
from django.db import transaction

from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from cart.models import Cart

from .models import Order, OrderItem
from .serializers import OrderSerializer

from django.shortcuts import get_object_or_404
from django.utils import timezone

# Create your views here.
class CheckoutView(APIView):

    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request):

        cart = Cart.objects.filter(
            user=request.user
        ).first()

        if not cart:
            return Response(
                {
                    "error": "Cart does not exist."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        cart_items = cart.items.select_related(
            "product"
        ).all()

        if not cart_items.exists():
            return Response(
                {
                    "error": "Your cart is empty."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Check stock before creating the order
        for cart_item in cart_items:

            if cart_item.quantity > cart_item.product.stock:
                return Response(
                    {
                        "error": (
                            f"Not enough stock for " 
                            f"{cart_item.product.name}."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

        # Create the order
        order = Order.objects.create(
            user=request.user,
            status='pending',
            payment_status='unpaid',
            total=0,
        )

        order_total = 0

        # Create order items
        for cart_item in cart_items:

            product = cart_item.product

            subtotal = (
                product.price * cart_item.quantity
            )

            OrderItem.objects.create(
                order=order,
                product=product,
                product_name=product.name,
                unit_price=product.price,
                quantity=cart_item.quantity,
                subtotal=subtotal,  
            )

            order_total += subtotal

            #Reduce stock
            product.stock -= cart_item.quantity
            product.save(update_fields=['stock'])


        #Save total
        order.total = order_total
        order.save(update_fields=['total'])

        #Empty the cart
        cart.items.all().delete()

        serializer = OrderSerializer(order)

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED,
        )

class OrderHistoryView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        orders = Order.objects.filter(
            user=request.user
        ).prefetch_related("items")

        serializer = OrderSerializer(
            orders,
            many=True,
        )

        return Response(serializer.data)

class OrderDetailView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, order_id):

        order = get_object_or_404(
            Order.objects.prefetch_related("items"),
            id=order_id,
            user=request.user,
        )

        serializer = OrderSerializer(order)

        return Response(serializer.data)

class OrderPaymentView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, order_id):

        order = get_object_or_404(
            Order,
            id=order_id,
            user=request.user,
        )

        # Prevent paying for an already-paid order
        if order.payment_status == "paid":
            return Response(
                {
                    "error": "This order has already been paid."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Simulate successful payment
        order.payment_status = "paid"
        order.status = "processing"
        order.paid_at = timezone.now()

        order.save(
            update_fields=[
                "payment_status",
                "status",
                "paid_at",
                "updated_at",
            ]
        )

        serializer = OrderSerializer(order)

        return Response(
            {
                "message": "Payment simulated successfully.",
                "order": serializer.data,
            },
            status=status.HTTP_200_OK,
        )



