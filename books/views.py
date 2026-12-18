from rest_framework.generics import ListAPIView

from .models import Author, Book, Reader
from .serializers import AuthorSerializer, BookSerializer, ReaderSerializer


class AuthorListApi(ListAPIView):
    queryset = Author.objects.order_by("last_name", "first_name")
    serializer_class = AuthorSerializer


class BookListApi(ListAPIView):
    queryset = Book.objects.order_by("title")
    serializer_class = BookSerializer


class ReaderListApi(ListAPIView):
    queryset = Reader.objects.prefetch_related("books").order_by("name")
    serializer_class = ReaderSerializer