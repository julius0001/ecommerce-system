from django.conf import settings
from django.db import models
from django.db.models.constraints import UniqueConstraint

# Create your models here.
class Cart(models.Model):
    user = models.OneToOneField(
       settings.AUTH_USER_MODEL, 
       on_delete=models.CASCADE, 
       related_name='cart' 
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username}'s Cart"

class CartItem(models.Model):
    cart = models.ForeignKey(
        Cart,
        on_delete=models.CASCADE,
        related_name="items",
    )
    product = models.ForeignKey(
        "products.Product",
        on_delete=models.CASCADE,
        related_name="cart_items",
    )
    quantity = models.PositiveIntegerField(default=1)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["cart", "product"],
                name="unique_product_per_cart",
            )
        ]

    def __str__(self):
        return f"{self.product.name} x {self.quantity}"


    UniqueConstraint(
        fields=["cart", "product"],
        name="unique_product_per_cart",
    )
