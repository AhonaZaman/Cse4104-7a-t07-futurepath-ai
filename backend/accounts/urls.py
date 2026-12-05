from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import (
    RegisterView, LogoutView, StudentProfileView, SkillListCreateView,
    EmployerListCreateView, InternshipListCreateView, ApplicationListCreateView,
    AIReportListCreateView, RoadmapListCreateView
)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('logout/', LogoutView.as_view(), name='logout'),
    path('profile/', StudentProfileView.as_view(), name='profile'),
    path('skills/', SkillListCreateView.as_view(), name='skills'),
    path('employers/', EmployerListCreateView.as_view(), name='employers'),
    path('internships/', InternshipListCreateView.as_view(), name='internships'),
    path('applications/', ApplicationListCreateView.as_view(), name='applications'),
    path('ai-reports/', AIReportListCreateView.as_view(), name='ai-reports'),
    path('roadmaps/', RoadmapListCreateView.as_view(), name='roadmaps'),
]
