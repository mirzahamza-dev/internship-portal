from django.http import JsonResponse
from rest_framework.permissions import IsAuthenticated,AllowAny
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from .models import Job, Application
from .serializer import JobSerializer, ApplicationSerializer,UserSerializer,RegistrationSerializer

# Create your views here.

@api_view(['GET'])
@permission_classes([AllowAny])
def job_list(request):
    if request.method == 'GET':
        jobs =Job.objects.filter(is_active = True).order_by('-created_at')
        serializer = JobSerializer(jobs,many=True)
        return Response(serializer.data)

    serializer= JobSerializer(data = request.data)
    if serializer.is_valid:
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def Application_list(request):
    if request.method == 'GET':
        applications = Application.objects.filter(user=request.user)
        serializer = ApplicationSerializer(applications, many=True)
        return Response(serializer.data)

    serializer = ApplicationSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save(user=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([AllowAny])
def job_details(request, pk):
    try:
        job = Job.objects.get(id=pk, is_active=True)
        serializer = JobSerializer(job, context={'request':request})
        return Response(serializer.data)
    except Job.DoesNotExist:
        return Response({'error':'Job Not Found'},status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = RegistrationSerializer(data= request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response({"message":"User Was Created SuccessFully", "user":UserSerializer(user).data}, status=status.HTTP_201_CREATED)
    else:
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)