from django.conf import settings
from django.db import models

from products.models import Product

from django.utils import timezone

# Create your models here.
class Order(models.Model):

     STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('processing', 'Processing'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]

     PAYMENT_STATUS_CHOICES = [
          ('unpaid', 'Unpaid'),
          ('paid', 'Paid'),
     ]
          

     user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='orders'
     )

     status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
     )

     payment_status = models.CharField(
        max_length=20,
        choices=PAYMENT_STATUS_CHOICES,
        default='unpaid'
     )

     total = models.DecimalField(
        max_digits=12, 
        decimal_places=2,
        default=0,
     )

     paid_at = models.DateTimeField(
        null=True,
        blank=True
     )

     created_at = models.DateTimeField(auto_now_add=True)
     updated_at = models.DateTimeField(auto_now=True)

     def __str__(self):
        return f"Order {self.id} - {self.user.username}"

class OrderItem(models.Model):

    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE,
        related_name='items'
    )

    product = models.ForeignKey(
        Product,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='order_items'
    )

    product_name = models.CharField(max_length=255)

    unit_price = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0,
    )

    quantity = models.PositiveIntegerField()

    subtotal = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0,
    )

    def __str__(self):
        return f"{self.product_name} x {self.quantity}"
