from rest_framework import serializers

from .models import Cart, CartItem


class CartItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(
        source="product.name",
        read_only=True,
    )

    unit_price = serializers.DecimalField(
        source="product.price",
        max_digits=10,
        decimal_places=2,
        read_only=True,
    )

    subtotal = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        read_only=True,
    )

    image = serializers.ImageField(
        source="product.image",
        read_only=True,
    )

    class Meta:
        model = CartItem
        fields = [
            "id",
            "product",
            "product_name",
            "quantity",
            "unit_price",
            "subtotal",
            "image",
        ]
        read_only_fields = [
            "id",
            "product_name",
            "unit_price",
            "subtotal",
            "image",
        ]

    def validate_quantity(self, value):

        if value <= 0:
            raise serializers.ValidationError(
                "Quantity must be greater than zero"
            )

        return value


class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(
        many=True,
        read_only=True,
    )

    total = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        read_only=True,
    )

    total_items = serializers.IntegerField(
        read_only=True,
    )

    class Meta:
        model = Cart
        fields = [
            "id",
            "items",
            "total_items",
            "total",
            "created_at",
            "updated_at",
        ]

    def validate(self, attrs):

        product = attrs.get("product")
        quantity = attrs.get("quantity")

        if quantity > product.stock:
            raise serializers.ValidationError(
               {
                    "quantity": (
                        f"Only {product.stock} "
                        f"items are available."
                    )
                }
            )

        return attrs