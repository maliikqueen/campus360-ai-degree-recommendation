# recommendation/serializers/profile_serializers.py
from rest_framework import serializers
from recommendation.models import StudentProfile, SubjectMark, StudentInterest, StudentGoal, Interest, CareerGoal

class SubjectMarkSerializer(serializers.ModelSerializer):
    class Meta:
        model = SubjectMark
        fields = ['subject_name', 'marks_obtained', 'total_marks']

class StudentProfileSerializer(serializers.ModelSerializer):
    marks = SubjectMarkSerializer(many=True, required=False)
    
    # For reading: return list of interest names
    interests = serializers.SerializerMethodField()
    goals = serializers.SerializerMethodField()
    
    # For writing: accept list of strings
    interest_names = serializers.ListField(
        child=serializers.CharField(),
        write_only=True,
        required=False
    )
    goal_names = serializers.ListField(
        child=serializers.CharField(),
        write_only=True,
        required=False
    )

    class Meta:
        model = StudentProfile
        fields = ['id', 'user', 'educational_background', 'marks', 'interests', 'goals', 'interest_names', 'goal_names']
        read_only_fields = ['user']

    def get_interests(self, obj):
        return [si.interest.name for si in obj.interests.all()]

    def get_goals(self, obj):
        return [sg.goal.name for sg in obj.goals.all()]

    def update(self, instance, validated_data):
        marks_data = validated_data.pop('marks', [])
        interest_names = validated_data.pop('interest_names', [])
        goal_names = validated_data.pop('goal_names', [])
        
        instance.educational_background = validated_data.get('educational_background', instance.educational_background)
        instance.save()

        # Update marks
        instance.marks.all().delete()
        for mark_data in marks_data:
            SubjectMark.objects.create(student=instance, **mark_data)

        # Update interests
        instance.interests.all().delete()
        for name in interest_names:
            interest, _ = Interest.objects.get_or_create(name=name)
            StudentInterest.objects.create(student=instance, interest=interest)

        # Update goals
        instance.goals.all().delete()
        for name in goal_names:
            goal, _ = CareerGoal.objects.get_or_create(name=name)
            StudentGoal.objects.create(student=instance, goal=goal)

        return instance