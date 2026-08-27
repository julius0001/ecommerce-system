from django.contrib import admin
from .models import Order, OrderItem

# Register your models here.
@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):

    list_display = [
        "id",
        "user",
        "status",
        "payment_status",
        "total",
        "created_at",
        "updated_at",
    ]

    list_filter = [
        "status",
        "payment_status",
        "created_at",
        "updated_at",
    ]
    
@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = [
        "id",
        "order",
        "product",
        "product_name",
        "unit_price",
        "quantity",
        "subtotal"
    ]
