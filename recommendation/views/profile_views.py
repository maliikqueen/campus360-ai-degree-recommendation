from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from recommendation.models import StudentProfile
from recommendation.serializers.profile_serializers import StudentProfileSerializer

class StudentProfileUpdateView(generics.UpdateAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = StudentProfileSerializer

    def get_object(self):
        profile, _ = StudentProfile.objects.get_or_create(user=self.request.user)
        return profile
