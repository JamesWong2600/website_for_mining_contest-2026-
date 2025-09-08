from django.db import models

class UserProfile(models.Model):
    username = models.CharField(max_length=150, unique=True)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=128)
    lastloginip = models.GenericIPAddressField(null=True, blank=True)
    lastlogintime = models.DateTimeField(null=True, blank=True)
    credit = models.IntegerField(default=0)

    def __str__(self):
        return self.username