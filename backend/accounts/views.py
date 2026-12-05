from django.contrib.auth.models import User
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Skill, Student, Employer, Internship, Application, AI_Analysis_Report, Learning_Roadmap
from .serializers import (
    RegisterSerializer, SkillSerializer, StudentSerializer, EmployerSerializer,
    InternshipSerializer, ApplicationSerializer, AIAnalysisReportSerializer, LearningRoadmapSerializer
)

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (permissions.AllowAny,)
    serializer_class = RegisterSerializer

class LogoutView(APIView):
    permission_classes = (permissions.IsAuthenticated,)

    def post(self, request):
        return Response({"message": "Successfully logged out."}, status=status.HTTP_200_OK)

class StudentProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = StudentSerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_object(self):
        student, _ = Student.objects.get_or_create(
            user=self.request.user,
            defaults={
                'student_id': f"STU-{self.request.user.id:04d}",
                'name': self.request.user.get_full_name() or self.request.user.username,
                'email': self.request.user.email,
            }
        )
        return student

class SkillListCreateView(generics.ListCreateAPIView):
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer
    permission_classes = (permissions.AllowAny,)

class EmployerListCreateView(generics.ListCreateAPIView):
    queryset = Employer.objects.all()
    serializer_class = EmployerSerializer
    permission_classes = (permissions.IsAuthenticatedOrReadOnly,)

class InternshipListCreateView(generics.ListCreateAPIView):
    queryset = Internship.objects.all().order_by('-created_at')
    serializer_class = InternshipSerializer
    permission_classes = (permissions.IsAuthenticatedOrReadOnly,)

class ApplicationListCreateView(generics.ListCreateAPIView):
    queryset = Application.objects.all().order_by('-applied_at')
    serializer_class = ApplicationSerializer
    permission_classes = (permissions.IsAuthenticated,)

class AIReportListCreateView(generics.ListCreateAPIView):
    queryset = AI_Analysis_Report.objects.all().order_by('-created_at')
    serializer_class = AIAnalysisReportSerializer
    permission_classes = (permissions.IsAuthenticated,)

class RoadmapListCreateView(generics.ListCreateAPIView):
    queryset = Learning_Roadmap.objects.all().order_by('-roadmap_id')
    serializer_class = LearningRoadmapSerializer
    permission_classes = (permissions.IsAuthenticated,)
