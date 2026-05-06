from django.db import models
from django.contrib.auth.models import User


# ================= ROOM =================
class Room(models.Model):
    CATEGORY_CHOICES = [
        ("standard", "Standard"),
        ("deluxe", "Deluxe"),
        ("suite", "Suite"),
    ]

    name = models.CharField(max_length=100)
    price = models.IntegerField()
    image = models.ImageField(upload_to="rooms/")
    description = models.TextField()
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    is_available = models.BooleanField(default=True)

    def __str__(self):
        return self.name


# ================= BOOKING =================
class Booking(models.Model):
    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("approved", "Approved"),
        ("rejected", "Rejected"),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    room = models.ForeignKey(Room, on_delete=models.CASCADE)

    check_in = models.DateField()
    check_out = models.DateField()
    guests = models.IntegerField()

    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="pending")
    payment_method = models.CharField(max_length=50, blank=True, null=True)
reference_code = models.CharField(max_length=100, blank=True, null=True)
payment_status = models.CharField(max_length=50, default="unpaid")


def __str__(self):
        return f"{self.room.name} - {self.user.username}"


