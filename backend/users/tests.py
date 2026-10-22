from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase


User = get_user_model()


class ProfilePermissionTests(APITestCase):

    def setUp(self):
        self.user = User.objects.create_user(
            username="profilecustomer",
            email="profilecustomer@example.com",
            password="test-password",
        )
        self.client.force_authenticate(user=self.user)

    def test_profile_reports_staff_status_as_read_only(self):
        response = self.client.patch(
            "/api/auth/profile/",
            {"is_staff": True},
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertFalse(response.data["is_staff"])
        self.user.refresh_from_db()
        self.assertFalse(self.user.is_staff)

    def test_profile_updates_first_and_last_name(self):
        response = self.client.patch(
            "/api/auth/profile/",
            {
                "first_name": "Taylor",
                "last_name": "Customer",
            },
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["first_name"], "Taylor")
        self.assertEqual(response.data["last_name"], "Customer")
        self.user.refresh_from_db()
        self.assertEqual(self.user.first_name, "Taylor")
        self.assertEqual(self.user.last_name, "Customer")

    def test_profile_requires_authentication(self):
        self.client.force_authenticate(user=None)

        response = self.client.get("/api/auth/profile/")

        self.assertIn(
            response.status_code,
            [status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN],
        )
