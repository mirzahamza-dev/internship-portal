from django.db import models
from django.contrib.auth.models import User
from django.core.validators import FileExtensionValidator
# Create your models here.


class Job(models.Model):
    JOB_TYPE=[
        ('internship', 'Internship'),
        ('remote','Remote'),
        ('onside','Onside'),
    ]
    title = models.CharField(max_length=200)
    description=models.TextField()
    city= models.CharField(max_length=50)
    job_type = models.CharField(max_length=50,choices=JOB_TYPE)
    category =models.CharField(max_length=100)
    salary =models.CharField(max_length=100, blank=True, null=True)
    is_active = models.BooleanField(default=True) 
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
        

class Application(models.Model):
    STATUS_CHOICES=[
        ('pending','Pending'),
        ('shortlist','Shortlist'),
        ('rejected','Rejected'),
    ]
    job = models.ForeignKey( Job, on_delete=models.CASCADE, related_name='application' )
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    resume = models.FileField(upload_to='resume/', validators=[FileExtensionValidator(['pdf'])])
    cover_letter = models.TextField(blank=True)
    status = models.CharField(max_length=50,choices=STATUS_CHOICES,default='pending')
    applied_at=models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Application for {self.job.title}"