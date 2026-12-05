from django.db import models
from django.contrib.auth.models import User


class Skill(models.Model):
    resource_id = models.CharField(max_length=50, unique=True, blank=True, null=True)
    title = models.CharField(max_length=150, unique=True)
    resource_link = models.URLField(blank=True)

    def __str__(self):
        return self.title


class Student(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='student_profile')
    student_id = models.CharField(max_length=50, unique=True)
    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    cgpa = models.DecimalField(max_digits=3, decimal_places=2, null=True, blank=True)
    education = models.TextField(blank=True)
    interest = models.TextField(blank=True)
    career_goal = models.CharField(max_length=200, blank=True)
    resume_file = models.FileField(upload_to='resumes/', blank=True, null=True)
    skills = models.ManyToManyField(Skill, related_name='students', blank=True)

    def __str__(self):
        return f"{self.student_id} - {self.name}"


class Employer(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='employer_profile', null=True, blank=True)
    employer_id = models.CharField(max_length=50, unique=True)
    company_name = models.CharField(max_length=200)
    email = models.EmailField()
    password = models.CharField(max_length=128, blank=True)
    industry_type = models.CharField(max_length=150, blank=True)
    website = models.URLField(blank=True)

    def __str__(self):
        return f"{self.employer_id} - {self.company_name}"


class Internship(models.Model):
    job_id = models.CharField(max_length=50, unique=True)
    title = models.CharField(max_length=200)
    required_skills = models.TextField()
    employer = models.ForeignKey(Employer, on_delete=models.CASCADE, related_name='internships', null=True, blank=True)
    skills = models.ManyToManyField(Skill, related_name='internships', blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.job_id} - {self.title}"


class Application(models.Model):
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Shortlisted', 'Shortlisted'),
        ('Accepted', 'Accepted'),
        ('Rejected', 'Rejected'),
    ]
    application_id = models.CharField(max_length=50, unique=True)
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='applications')
    internship = models.ForeignKey(Internship, on_delete=models.CASCADE, related_name='applications')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    applied_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('student', 'internship')

    def __str__(self):
        return f"{self.application_id}: {self.student.name} -> {self.internship.title}"


class AI_Analysis_Report(models.Model):
    report_id = models.CharField(max_length=50, unique=True)
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='ai_reports')
    internship = models.ForeignKey(Internship, on_delete=models.SET_NULL, null=True, blank=True, related_name='evaluations')
    match_score = models.FloatField(default=0.0)
    career_readiness_score = models.FloatField(default=0.0)
    skill_gaps = models.TextField(blank=True)
    suggestions = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.report_id} - {self.student.name}"


class Learning_Roadmap(models.Model):
    roadmap_id = models.CharField(max_length=50, unique=True)
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='roadmaps')
    internship = models.ForeignKey(Internship, on_delete=models.SET_NULL, null=True, blank=True, related_name='roadmaps')
    skill = models.ForeignKey(Skill, on_delete=models.SET_NULL, null=True, blank=True, related_name='roadmaps')
    learning_plan = models.TextField()
    progress_status = models.CharField(max_length=50, default='In Progress')
    apply_date = models.DateField(null=True, blank=True)
    goal_date = models.DateField(null=True, blank=True)

    def __str__(self):
        return f"{self.roadmap_id} - {self.student.name}"
