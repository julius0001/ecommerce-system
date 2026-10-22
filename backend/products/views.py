import re

from django.db.models import Q
from rest_framework import filters, serializers, viewsets
from rest_framework.decorators import action
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Product
from .permissions import IsAdminOrReadOnly
from .serializers import ProductSerializer


class ShoppingAssistantQuestionSerializer(serializers.Serializer):
    question = serializers.CharField(max_length=500, allow_blank=False)


class ShoppingAssistantView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = ShoppingAssistantQuestionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        question = serializer.validated_data["question"]

        response, products = self.answer_question(question)
        return Response({
            "response": response,
            "products": ProductSerializer(products, many=True).data,
        })

    @staticmethod
    def answer_question(question):
        normalized_question = question.lower()
        question_words = {
            word[:-1] if word.endswith("s") and len(word) > 3 else word
            for word in re.findall(r"[a-z0-9]+", normalized_question)
        }
        wants_lowest_price = question_words.intersection(
            {"cheapest", "cheap", "cheaper", "affordable", "budget"}
        )
        wants_stock = question_words.intersection(
            {"available", "availability", "stock", "left"}
        )

        if re.match(
            r"^(hi|hello|hey|good morning|good afternoon|good evening)\b",
            normalized_question,
        ):
            return (
                "Hi! I'm the Mj-Store shopping assistant. Ask me about "
                "products, prices, or current stock.",
                [],
            )

        if question_words.intersection({"order", "orders", "tracking", "track"}):
            return (
                "You can review your purchases and order status from the "
                "Orders page after signing in.",
                [],
            )

        stop_words = {
            "a", "an", "and", "are", "can", "do", "does", "for", "have",
            "i", "in", "is", "it", "me", "of", "on", "our", "please",
            "show", "tell", "the", "there", "this", "to", "we", "what",
            "which", "with", "you", "your", "s", "product", "products", "item",
            "items", "price", "prices", "cost", "costs", "much", "how",
            "available", "availability", "stock", "left", "recommend",
            "recommendation", "cheapest", "cheap", "cheaper", "affordable",
            "budget", "under", "below", "less", "than", "within", "find",
            "looking", "want", "need", "buy", "purchase", "get", "best",
            "all", "catalog", "catalogue", "list", "currently",
        }
        search_words = {
            word for word in question_words
            if word not in stop_words and not word.isdecimal()
        }

        products = list(Product.objects.all().order_by("-created_at"))
        if search_words:
            matching_products = [
                product for product in products
                if search_words.intersection(
                    {
                        word[:-1] if word.endswith("s") and len(word) > 3 else word
                        for word in re.findall(
                            r"[a-z0-9]+",
                            f"{product.name} {product.description}".lower(),
                        )
                    }
                )
            ]
        else:
            matching_products = products

        if not matching_products:
            return (
                "I couldn't find a matching product in our catalog. Try a "
                "product name or type, such as laptop, phone, or earbuds.",
                [],
            )

        budget_match = re.search(
            r"(?:under|below|less than|within)\s*(?:ksh\s*)?([\d,]+)",
            normalized_question,
        )
        if budget_match:
            budget = int(budget_match.group(1).replace(",", ""))
            matching_products = [
                product for product in matching_products
                if product.price <= budget
            ]
            if not matching_products:
                return (
                    f"I couldn't find a matching product priced at or under "
                    f"KSh {budget:,}. Try a higher budget or another product.",
                    [],
                )

        if wants_stock:
            matching_products.sort(key=lambda product: product.stock == 0)
            selected_products = matching_products[:3]
            details = [
                f"{product.name}: "
                f"{product.stock} in stock"
                if product.stock
                else f"{product.name}: currently out of stock"
                for product in selected_products
            ]
            response = "Here's the current stock for matching products: "
            response += "; ".join(details) + "."
        elif wants_lowest_price:
            matching_products.sort(key=lambda product: product.price)
            selected_products = matching_products[:3]
            cheapest = selected_products[0]
            response = (
                f"The lowest-priced match is {cheapest.name} at "
                f"KSh {cheapest.price}. Here are a few matching options."
            )
        elif not search_words:
            selected_products = matching_products[:3]
            response = "Here are a few products from our catalog:"
        else:
            selected_products = matching_products[:3]
            response = (
                f"I found {len(matching_products)} matching "
                f"{'product' if len(matching_products) == 1 else 'products'}. "
                "Here are the closest matches:"
            )

        return response, selected_products


class ProductViewSet(viewsets.ModelViewSet):

    queryset = Product.objects.all().order_by("-created_at")
    
    serializer_class = ProductSerializer
    permission_classes = [IsAdminOrReadOnly]
    parser_classes = [JSONParser, FormParser, MultiPartParser]

    filter_backends = [
        filters.SearchFilter,
        filters.OrderingFilter,
    ]

    search_fields = [
        "name",
        "description",
    ]

    ordering_fields = [
        "name",
        "price",
        "created_at",
    ]

    def get_queryset(self):
        queryset = Product.objects.all().order_by("-created_at")

        in_stock = self.request.query_params.get("in_stock")

        if in_stock == "true":
            queryset = queryset.filter(stock__gt=0)

        category = self.request.query_params.get("category")
        if category:
            cat = category.strip()
            queryset = queryset.filter(
                Q(category__iexact=cat) | Q(name__icontains=cat)
            )

        return queryset

    @action(detail=False, methods=["get"])
    def categories(self, request):
        all_products = Product.objects.all()
        categories_data = [
            {
                "id": "Smartphones",
                "name": "Smartphones",
                "icon": "📱",
                "description": "Discover the latest smartphones.",
                "count": all_products.filter(
                    Q(category__iexact="Smartphones") | Q(name__icontains="phone")
                ).count(),
            },
            {
                "id": "Laptops",
                "name": "Laptops",
                "icon": "💻",
                "description": "Powerful laptops for work and play.",
                "count": all_products.filter(
                    Q(category__iexact="Laptops") | Q(name__icontains="laptop")
                ).count(),
            },
            {
                "id": "Accessories",
                "name": "Accessories",
                "icon": "🎧",
                "description": "Complete your setup with accessories.",
                "count": all_products.filter(
                    Q(category__iexact="Accessories")
                    | Q(name__icontains="mouse")
                    | Q(name__icontains="keyboard")
                    | Q(name__icontains="stand")
                    | Q(name__icontains="earbuds")
                ).count(),
            },
            {
                "id": "Electronics",
                "name": "Electronics",
                "icon": "🖥️",
                "description": "Explore our electronics collection.",
                "count": all_products.filter(
                    Q(category__iexact="Electronics")
                    | Q(name__icontains="watch")
                ).count(),
            },
        ]
        return Response(categories_data)