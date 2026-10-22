from io import BytesIO

from django.test import TestCase
from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile
from rest_framework.test import APITestCase
from rest_framework import status
from PIL import Image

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
        response = self.client.get("/api/products/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_product_detail(self):
        response = self.client.get(f"/api/products/{self.product.id}/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_product_exists(self):
        self.assertEqual(self.product.name, "Test Phone")

    def test_product_categories(self):
        response = self.client.get("/api/products/categories/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        category_ids = [c["id"] for c in response.data]
        self.assertIn("Smartphones", category_ids)
        self.assertIn("Laptops", category_ids)

    def test_product_filter_by_category(self):
        Product.objects.create(
            name="Ultrabook X",
            description="Slim laptop",
            category="Laptops",
            price=60000,
            stock=5,
        )
        response = self.client.get("/api/products/?category=Laptops")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        results = response.data.get("results", response.data)
        names = [p["name"] for p in results]
        self.assertIn("Ultrabook X", names)


class StaffProductManagementAPITestCase(APITestCase):

    def setUp(self):
        self.staff_user = User.objects.create_user(
            username="catalogstaff",
            email="catalogstaff@example.com",
            password="test-password",
            is_staff=True,
        )
        self.customer = User.objects.create_user(
            username="catalogcustomer",
            email="catalogcustomer@example.com",
            password="test-password",
        )
        self.product = Product.objects.create(
            name="Existing Product",
            description="An existing catalog product",
            price=25,
            stock=3,
        )
        self.url = "/api/products/"

    def test_customer_cannot_create_products(self):
        self.client.force_authenticate(user=self.customer)
        response = self.client.post(
            self.url,
            {
                "name": "Unauthorized Product",
                "description": "Should not be created",
                "price": "10.00",
                "stock": 1,
            },
        )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        self.assertFalse(
            Product.objects.filter(name="Unauthorized Product").exists()
        )

    def test_anonymous_user_cannot_create_products(self):
        response = self.client.post(
            self.url,
            {
                "name": "Anonymous Product",
                "description": "Should not be created",
                "price": "10.00",
                "stock": 1,
            },
        )

        self.assertIn(
            response.status_code,
            [status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN],
        )
        self.assertFalse(
            Product.objects.filter(name="Anonymous Product").exists()
        )

    def test_staff_can_create_products(self):
        self.client.force_authenticate(user=self.staff_user)
        response = self.client.post(
            self.url,
            {
                "name": "Staff Product",
                "description": "Created from staff tools",
                "category": "Accessories",
                "price": "19.99",
                "stock": 4,
            },
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(Product.objects.filter(name="Staff Product").exists())

    def test_staff_can_upload_supported_image(self):
        image_buffer = BytesIO()
        Image.new("RGB", (2, 2), color="blue").save(
            image_buffer,
            format="PNG",
        )
        self.client.force_authenticate(user=self.staff_user)
        response = self.client.post(
            self.url,
            {
                "name": "Image Product",
                "description": "Product with image",
                "category": "Electronics",
                "price": "29.99",
                "stock": "2",
                "image": SimpleUploadedFile(
                    "product.png",
                    image_buffer.getvalue(),
                    content_type="image/png",
                ),
            },
            format="multipart",
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(response.data["image"])

    def test_product_price_must_be_positive(self):
        self.client.force_authenticate(user=self.staff_user)
        response = self.client.post(
            self.url,
            {
                "name": "Invalid Price Product",
                "description": "Invalid price",
                "price": "0.00",
                "stock": 1,
            },
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("price", response.data)

    def test_customer_cannot_edit_or_delete_products(self):
        self.client.force_authenticate(user=self.customer)
        detail_url = f"{self.url}{self.product.id}/"

        update_response = self.client.patch(
            detail_url,
            {"name": "Changed by customer"},
        )
        delete_response = self.client.delete(detail_url)

        self.assertEqual(
            update_response.status_code,
            status.HTTP_403_FORBIDDEN,
        )
        self.assertEqual(
            delete_response.status_code,
            status.HTTP_403_FORBIDDEN,
        )
        self.assertTrue(Product.objects.filter(pk=self.product.pk).exists())


class ShoppingAssistantAPITestCase(APITestCase):

    def setUp(self):
        self.product = Product.objects.create(
            name="Test Laptop",
            description="A laptop for work",
            price=75000,
            stock=4,
        )

    def test_catalog_question_returns_matching_product(self):
        response = self.client.post(
            "/api/chat/",
            {"question": "Do you have laptops in stock?"},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["products"][0]["id"], self.product.id)
        self.assertIn("4 in stock", response.data["response"])

    def test_empty_question_is_rejected(self):
        response = self.client.post(
            "/api/chat/",
            {"question": "   "},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_question_over_500_characters_is_rejected(self):
        response = self.client.post(
            "/api/chat/",
            {"question": "laptop " * 80},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_general_cheapest_question_returns_catalog_product(self):
        response = self.client.post(
            "/api/chat/",
            {"question": "What is your cheapest product?"},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["products"][0]["id"], self.product.id)

    def test_non_object_question_payload_is_rejected(self):
        response = self.client.post(
            "/api/chat/",
            ["laptop"],
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
