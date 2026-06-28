from django.db import models

# Create your models here.
from django.db import models
from django.contrib.auth import get_user_model
from academics.models import DegreeProgram

User = get_user_model()

# ---------- CHOICES ----------
BACKGROUND_CHOICES = [
    ('FSc Pre-Medical', 'FSc Pre-Medical'),
    ('FSc Pre-Engineering', 'FSc Pre-Engineering'),
    ('ICS Physics', 'ICS Physics'),
    ('ICS Statistics', 'ICS Statistics'),
    ('ICS Economics', 'ICS Economics'),
    ('ICom', 'ICom'),
    ('FA Arts / Humanities', 'FA Arts / Humanities'),
]

# ---------- STUDENT PROFILE ----------
class StudentProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    educational_background = models.CharField(max_length=50, choices=BACKGROUND_CHOICES, blank=True)

    def __str__(self):
        return f"{self.user.username}'s profile"

# ---------- SUBJECT MARKS ----------
class SubjectMark(models.Model):
    student = models.ForeignKey(StudentProfile, on_delete=models.CASCADE, related_name='marks')
    subject_name = models.CharField(max_length=100)
    marks_obtained = models.FloatField()
    total_marks = models.FloatField(default=200)

    class Meta:
        unique_together = ('student', 'subject_name')

    def percentage(self):
        return (self.marks_obtained / self.total_marks) * 100

# ---------- INTERESTS ----------
class Interest(models.Model):
    name = models.CharField(max_length=100, unique=True)

class StudentInterest(models.Model):
    student = models.ForeignKey(StudentProfile, on_delete=models.CASCADE, related_name='interests')
    interest = models.ForeignKey(Interest, on_delete=models.CASCADE)

    class Meta:
        unique_together = ('student', 'interest')

# ---------- CAREER GOALS ----------
class CareerGoal(models.Model):
    name = models.CharField(max_length=100, unique=True)

class StudentGoal(models.Model):
    student = models.ForeignKey(StudentProfile, on_delete=models.CASCADE, related_name='goals')
    goal = models.ForeignKey(CareerGoal, on_delete=models.CASCADE)

    class Meta:
        unique_together = ('student', 'goal')

# ---------- ELIGIBILITY ----------
class DegreeEligibility(models.Model):
    background = models.CharField(max_length=50, choices=BACKGROUND_CHOICES)
    degree = models.ForeignKey(DegreeProgram, on_delete=models.CASCADE, related_name='eligible_backgrounds')

    class Meta:
        unique_together = ('background', 'degree')

    def __str__(self):
        return f"{self.background} -> {self.degree.program_name}"

# ---------- TREND SCORE ----------
class TrendScore(models.Model):
    background = models.CharField(max_length=50, choices=BACKGROUND_CHOICES)
    degree = models.ForeignKey(DegreeProgram, on_delete=models.CASCADE, related_name='trends')
    score = models.IntegerField(help_text="Score between 0 and 10")

    class Meta:
        unique_together = ('background', 'degree')

    def __str__(self):
        return f"{self.background} -> {self.degree.program_name}: {self.score}/10"

# ---------- RECOMMENDATION HISTORY ----------
class Recommendation(models.Model):
    student = models.ForeignKey(StudentProfile, on_delete=models.CASCADE, related_name='recommendations')
    program = models.ForeignKey(DegreeProgram, on_delete=models.CASCADE)
    match_score = models.FloatField()
    reasons = models.JSONField(default=list)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-match_score']