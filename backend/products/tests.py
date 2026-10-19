from django.test import TestCase

from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase
from rest_framework import status

from .models import Product


User = get_user_model()


class ProductAPITestCase(APITestCase):

    def setUp(self):

        self.user = User.objects.create_user(
            username="testuser",
            password="TestPassword123",
        )

        self.product = Product.objects.create(
            name="Test Phone",
            description="Test product",
            price=50000,
            stock=10,
        )

    def test_product_list(self):

        response = self.client.get(
            "/api/products/"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

    def test_product_detail(self):

        response = self.client.get(
            f"/api/products/{self.product.id}/"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

    def test_product_exists(self):

        self.assertEqual(
            self.product.name,
            "Test Phone",
        )