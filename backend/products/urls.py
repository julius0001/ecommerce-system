from rest_framework.routers import DefaultRouter
from django.urls import path

from .views import ProductViewSet, ShoppingAssistantView


router = DefaultRouter()

router.register(
    "products",
    ProductViewSet,
    basename="product",
)

urlpatterns = [
    path("chat/", ShoppingAssistantView.as_view(), name="shopping-assistant"),
] + router.urls