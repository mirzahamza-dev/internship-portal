from rest_framework import serializers
from .models import Job,Application
from django.contrib.auth.models import User

class JobSerializer(serializers.ModelSerializer):
    class Meta:
        model = Job
        fields = '__all__'


class ApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Application
        fields ='__all__'
        read_only_fields = ['status', 'applied_at', 'user'] 

    def validate_resume(self, file):
        if file.size > 2 * 1024 * 1024:
            raise serializers.ValidationError("Resume 2MB se chhota hona chahiye.")
        return file


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields =['id','username','email']


class RegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only = True)
    password2 = serializers.CharField(write_only = True)

    class Meta:
        model = User
        fields = ['username','email','password','password2']

    def validate(self,data):
        if data['password'] != data['password2']:
            raise serializers.ValidationError("Password is not matched")
        return data

    def create(self,validated_data):
        username = validated_data['username']
        email = validated_data.get('email','')
        password = validated_data['password']
        user = User.objects.create_user(username=username, email=email, password=password  )
        return user