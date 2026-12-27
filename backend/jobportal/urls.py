from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from . import views
urlpatterns = [
    path('register/', views.register),
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('jobs/',views.job_list , name='job_list'),
    path('applications/', views.Application_list, name='application_list' ),
    path('jobs/<int:pk>/', views.job_details)
]
