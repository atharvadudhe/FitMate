from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .ml_utils import predict_calories
import google.generativeai as genai
import os

class CaloriePredictView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        user = request.user

        user_data = {
            "age": user.age,
            "weight": user.weight,
            "height": user.height,
            "gender": user.gender,
            "activity_level": user.activity_level,
            "goal": request.data.get("goal", "maintain"),
            "diet_preference": request.data.get("diet_preference", "vegetarian")
        }

        missing = [field for field in ["age", "weight", "height", "gender", "activity_level", "goal", "diet_preference"] if user_data.get(field) is None]
        if missing:
            return Response({"error": f"Missing profile fields: {', '.join(missing)}"}, status=400)

        try:
            calories = predict_calories(user_data)
            return Response({"daily_calorie": calories})
        except Exception as e:
            return Response({"error": str(e)}, status=400)


class FitnessSuggestionView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        user = request.user

        try:
            user_data = {
                "age": user.age,
                "weight": user.weight,
                "height": user.height,
                "gender": user.gender,
                "activity_level": user.activity_level,
                "goal": request.data.get("goal", "maintain"),
                "diet_preference": request.data.get("diet_preference", "vegetarian"),
            }

            from .ml_utils import predict_calories
            calorie_target = predict_calories(user_data)

            genai.configure(api_key=os.getenv('GOOGLE_API_KEY'))

            model = genai.GenerativeModel("models/gemini-2.5-flash")

            prompt = f"""
            You are a certified fitness and nutrition coach.
            The user needs to burn or maintain around {calorie_target} kcal per day 
            based on the following details.

            Provide only a short 2–3 line suggestion on how they can achieve this goal 
            (mention exercise or food habits if needed). Keep it realistic and motivational.

            Age: {user_data['age']}
            Weight: {user_data['weight']}
            Height: {user_data['height']}
            Gender: {user_data['gender']}
            Activity Level: {user_data['activity_level']}
            Goal: {user_data['goal']}
            Diet Preference: {user_data['diet_preference']}
            """

            response = model.generate_content(prompt)
            suggestion = getattr(response, "text", None)
            if not suggestion:
                suggestion = f"To reach your daily target of {calorie_target} kcal, stay consistent with exercise and balanced meals!"

            return Response({
                "daily_calorie_target": calorie_target,
                "suggestion": suggestion.strip()
            })

        except Exception as e:
            return Response({"error": str(e)}, status=500)
        

class FitnessChatBotView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        user = request.user
        message = request.data.get("message", "").strip()

        if not message:
            return Response({"error": "Message is required."}, status=400)

        try:
            genai.configure(api_key=os.getenv('GOOGLE_API_KEY'))
            model = genai.GenerativeModel("models/gemini-2.5-flash")

            prompt = f"""
            You are FitMate, an intelligent fitness and wellness assistant.
            The user wants a short, conversational, and motivational response.
            Use the user's profile to tailor advice.

            User Profile:
            - Age: {user.age}
            - Weight: {user.weight}
            - Height: {user.height}
            - Gender: {user.gender}
            - Activity Level: {user.activity_level}
            - Goal: {getattr(user, 'goal', 'maintain')}
            - Diet Preference: {getattr(user, 'diet_preference', 'vegetarian')}

            User's Message: "{message}"

            Respond naturally in 3–4 lines, focusing on fitness, health, or nutrition advice.
            """

            response = model.generate_content(prompt)
            reply = getattr(response, "text", None)

            if not reply:
                reply = "Keep going strong! Consistency and balance are the keys to lasting results 💪."

            return Response({"reply": reply.strip()})

        except Exception as e:
            return Response({"error": str(e)}, status=500)