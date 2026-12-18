from django.urls import path

from .views import AuthorListApi, BookListApi, ReaderListApi

urlpatterns = [
    path("authors/", AuthorListApi.as_view(), name="authors"),
    path("books/", BookListApi.as_view(), name="books"),
    path("readers/", ReaderListApi.as_view(), name="readers"),
]