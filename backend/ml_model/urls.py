from django.urls import path
from .views import CaloriePredictView, FitnessSuggestionView, FitnessChatBotView

urlpatterns = [
    path('predict/', CaloriePredictView.as_view(), name='predict_calories'),
    path('suggestion/', FitnessSuggestionView.as_view(), name='fitness_suggestion'),
    path("chatbot/", FitnessChatBotView.as_view(), name="fitness-chatbot"),
]
