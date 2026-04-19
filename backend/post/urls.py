from django.urls import path
from .views import PostListCreate, PostDetail
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('posts/', PostListCreate.as_view()),
    path('posts/<int:pk>/', PostDetail.as_view()),

    path('token/', TokenObtainPairView.as_view()),
    path('token/refresh/', TokenRefreshView.as_view()),
]