from django.urls import path
from .views import RegisterView, LoginView, doctor_list

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('doctors/', doctor_list, name='doctor-list'),  # <-- Liste des docteurs
]
