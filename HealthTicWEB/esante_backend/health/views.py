from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticated
from .models import HealthData
from .serializers import HealthDataSerializer

class HealthDataViewSet(ModelViewSet):
    queryset = HealthData.objects.all()  # ✅ OBLIGATOIRE POUR LE ROUTER
    serializer_class = HealthDataSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return HealthData.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
