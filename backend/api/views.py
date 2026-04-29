from django.contrib.auth.models import User
from django.contrib.auth import authenticate

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.authtoken.models import Token

from .models import Booking


# ================= SIGNUP =================
@api_view(['POST'])
def signup(request):
    name = request.data.get('name')
    email = request.data.get('email')
    password = request.data.get('password')

    if User.objects.filter(username=email).exists():
        return Response({"error": "User already exists"}, status=400)

    user = User.objects.create_user(
        username=email,
        email=email,
        password=password,
        first_name=name
    )

    return Response({"message": "User created"})


# ================= LOGIN =================
@api_view(['POST'])
def login(request):
    username = request.data.get("username")
    password = request.data.get("password")

    user = authenticate(username=username, password=password)

    if user:
        token, _ = Token.objects.get_or_create(user=user)

        return Response({
            "token": token.key,
            "username": user.username,
            "first_name": user.first_name
        })

    return Response({"error": "Invalid credentials"}, status=400)


# ================= CREATE BOOKING =================
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_booking(request):
    booking = Booking.objects.create(
        user=request.user,
        room_name=request.data.get("room_name"),
        price=request.data.get("price"),
        check_in=request.data.get("check_in"),
        check_out=request.data.get("check_out"),
        guests=request.data.get("guests"),
    )

    return Response({"message": "Booking created"})


# ================= GET MY BOOKINGS =================
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_bookings(request):
    bookings = Booking.objects.filter(user=request.user)

    data = [
        {
            "room_name": b.room_name,
            "price": b.price,
            "check_in": b.check_in,
            "check_out": b.check_out,
            "guests": b.guests,
            "status": b.status,   # ✅ include status
        }
        for b in bookings
    ]

    return Response(data)


# ================= ADMIN LOGIN =================
@api_view(['POST'])
def admin_login(request):
    username = request.data.get("username")
    password = request.data.get("password")

    user = authenticate(username=username, password=password)

    if user and user.is_staff:
        token, _ = Token.objects.get_or_create(user=user)

        return Response({
            "token": token.key,
            "first_name": user.first_name
        })

    return Response({"error": "Not authorized as admin"}, status=403)


# ================= ADMIN DASHBOARD =================
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_dashboard(request):

    if not request.user.is_staff:
        return Response({"error": "Unauthorized"}, status=403)

    users = User.objects.all().values("id", "username", "email")

    bookings = Booking.objects.all().values(
        "id",              # ✅ REQUIRED for delete/update
        "room_name",
        "price",
        "check_in",
        "check_out",
        "guests",
        "status"          # ✅ REQUIRED for UI
    )

    return Response({
        "users": list(users),
        "bookings": list(bookings)
    })


# ================= ADMIN: DELETE BOOKING =================
@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_booking(request, id):
    if not request.user.is_staff:
        return Response({"error": "Unauthorized"}, status=403)

    try:
        booking = Booking.objects.get(id=id)
        booking.delete()
        return Response({"message": "Deleted"})
    except Booking.DoesNotExist:
        return Response({"error": "Not found"}, status=404)


# ================= ADMIN: UPDATE STATUS =================
@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_booking_status(request, id):
    if not request.user.is_staff:
        return Response({"error": "Unauthorized"}, status=403)

    try:
        booking = Booking.objects.get(id=id)

        status = request.data.get("status")

        if status not in ["pending", "approved", "rejected"]:
            return Response({"error": "Invalid status"}, status=400)

        booking.status = status
        booking.save()

        return Response({"message": "Updated"})
    except Booking.DoesNotExist:
        return Response({"error": "Not found"}, status=404)


# ================= ADMIN: ANALYTICS =================
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_analytics(request):
    if not request.user.is_staff:
        return Response({"error": "Unauthorized"}, status=403)

    bookings = Booking.objects.all()

    total_bookings = bookings.count()
    total_revenue = sum(
        b.price for b in bookings if b.status == "approved"
    )

    return Response({
        "total_bookings": total_bookings,
        "total_revenue": total_revenue,
    })