from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from .models import CustomUser
from .serializers import UserSerializer
import joblib
import numpy as np
import os

class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]
    def post(self, request):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class LoginView(APIView):
    permission_classes = [permissions.AllowAny]
    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")
        user = authenticate(username=username, password=password)
        if user is not None:
            refresh = RefreshToken.for_user(user)
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            })
        else:
            return Response({'error': 'Invalid Credentials'}, status=status.HTTP_401_UNAUTHORIZED)

class ProfileView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        data = {
            'username': user.username,
            'email': user.email,
            'age': user.age,
            'height': user.height,
            'weight': user.weight,
            'activity_level': user.activity_level,
            'gender': user.gender
        }
        return Response(data)

class ProfileUpdateView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def put(self, request):
        user = request.user
        for field, value in request.data.items():
            setattr(user, field, value)
        user.save()
        return Response({'message': 'Profile updated successfully'})

class CaloriePredictView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        model_path = os.path.join(os.path.dirname(__file__), 'calorie_predictor.pkl')
        model = joblib.load(model_path)

        user = request.user
        data = np.array([[user.age, user.height, user.weight]])
        predicted_calories = model.predict(data)[0]
        return Response({'recommended_calories': round(predicted_calories, 2)})
