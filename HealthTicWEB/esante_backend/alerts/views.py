# alerts/views.py
from rest_framework import viewsets
from .models import Alert
from .serializers import AlertSerializer

class AlertViewSet(viewsets.ModelViewSet):
    """
    ViewSet pour gérer les alertes.
    - GET /api/alerts/          -> lister toutes les alertes
    - POST /api/alerts/         -> créer une alerte
    - PUT/PATCH /api/alerts/{id}/ -> modifier une alerte
    - DELETE /api/alerts/{id}/  -> supprimer une alerte
    """
    queryset = Alert.objects.all()  # ✅ très important
    serializer_class = AlertSerializer
