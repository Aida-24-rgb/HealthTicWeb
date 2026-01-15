from django.db import models
from django.conf import settings

User = settings.AUTH_USER_MODEL

class HealthData(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    heart_rate = models.IntegerField()
    oxygen_level = models.FloatField()
    temperature = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Santé {self.user}"
