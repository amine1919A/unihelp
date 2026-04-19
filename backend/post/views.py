from django.shortcuts import render
from rest_framework.views import APIView

from rest_framework.response import Response
from .models import Post
from .serializers import Postserializer


class PostListCreate(APIView):
    def get(self,request):
        posts=Post.objects.all()
        serializer= Postserializer(posts,many=True)

        return Response(serializer.data)
    
    def post(self,request):
        serializer= Postserializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
        
        return Response(serializer.data)