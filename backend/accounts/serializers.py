from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Skill, Student, Employer, Internship, Application, AI_Analysis_Report, Learning_Roadmap

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ('id', 'username', 'first_name', 'last_name', 'email', 'password')

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
            password=validated_data['password']
        )
        full_name = f"{user.first_name} {user.last_name}".strip() or user.username
        Student.objects.create(
            user=user,
            student_id=f"STU-{user.id:04d}",
            name=full_name,
            email=user.email
        )
        return user

class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = '__all__'

class StudentSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Student
        fields = '__all__'
        read_only_fields = ('user',)

class EmployerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employer
        fields = '__all__'
        read_only_fields = ('user',)

class InternshipSerializer(serializers.ModelSerializer):
    class Meta:
        model = Internship
        fields = '__all__'

class ApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Application
        fields = '__all__'
        read_only_fields = ('status',)

class AIAnalysisReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = AI_Analysis_Report
        fields = '__all__'

class LearningRoadmapSerializer(serializers.ModelSerializer):
    class Meta:
        model = Learning_Roadmap
        fields = '__all__'
