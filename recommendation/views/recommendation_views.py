from rest_framework import status, generics
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from recommendation.models import StudentProfile, Recommendation
from recommendation.services.recommendation_engine import RecommendationEngine

class RecommendationResultsView(generics.GenericAPIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        profile = StudentProfile.objects.get(user=request.user)
        engine = RecommendationEngine(profile)
        recommendations = engine.get_recommendations()

        # Save to history
        Recommendation.objects.filter(student=profile).delete()
        for rec in recommendations:
            Recommendation.objects.create(
                student=profile,
                program=rec['program'],
                match_score=rec['score'],
                reasons=rec['detailed_reasons']
            )

        response_data = [{
            'program_name': rec['program'].program_name,
            'program_code': rec['program'].program_code,
            'match_score': rec['score'],
            'summary': rec['summary'],
            'detailed_reasons': rec['detailed_reasons'],
            'top_strengths': rec['top_strengths']
        } for rec in recommendations]

        return Response(response_data, status=status.HTTP_200_OK)
