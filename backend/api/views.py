from datetime import timedelta

from django.contrib.auth.models import User
from django.contrib.auth import authenticate

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.authtoken.models import Token

from .models import Booking, Room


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
    try:
        room = Room.objects.get(id=request.data.get("room_id"))

        booking = Booking.objects.create(
            user=request.user,
            room=room,
            check_in=request.data.get("check_in"),
            check_out=request.data.get("check_out"),
            guests=request.data.get("guests"),
        )

        return Response({
            "message": "Booking created",
            "booking": {
                "id": booking.id,
                "check_in": booking.check_in,
                "check_out": booking.check_out,
                "guests": booking.guests,
            }
        })

    except Room.DoesNotExist:
        return Response({"error": "Room not found"}, status=404)


# ================= GET MY BOOKINGS =================
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_bookings(request):
    bookings = Booking.objects.select_related("room").filter(user=request.user)

    data = [
        {
            "id": b.id,
            "room_name": b.room.name,
            "price": b.room.price,
            "check_in": b.check_in,
            "check_out": b.check_out,
            "guests": b.guests,
            "status": b.status,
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

    return Response({"error": "Not authorized"}, status=403)


# ================= ADMIN DASHBOARD =================
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_dashboard(request):
    if not request.user.is_staff:
        return Response({"error": "Unauthorized"}, status=403)

    users = User.objects.all().values("id", "username", "email")

    bookings = Booking.objects.select_related("room").all()

    booking_data = [
        {
            "id": b.id,
            "room_name": b.room.name,
            "price": b.room.price,
            "check_in": b.check_in,
            "check_out": b.check_out,
            "guests": b.guests,
            "status": b.status,
        }
        for b in bookings
    ]

    return Response({
        "users": list(users),
        "bookings": booking_data
    })


# ================= DELETE BOOKING =================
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


# ================= UPDATE STATUS =================
@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_booking_status(request, id):
    if not request.user.is_staff:
        return Response({"error": "Unauthorized"}, status=403)

    try:
        booking = Booking.objects.get(id=id)
        booking.status = request.data.get("status")
        booking.save()

        return Response({"message": "Updated"})
    except Booking.DoesNotExist:
        return Response({"error": "Not found"}, status=404)


# ================= ADMIN ANALYTICS =================
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_analytics(request):
    if not request.user.is_staff:
        return Response({"error": "Unauthorized"}, status=403)

    bookings = Booking.objects.select_related("room").all()

    total_bookings = bookings.count()
    total_revenue = sum(
        b.room.price for b in bookings if b.status == "approved"
    )

    return Response({
        "total_bookings": total_bookings,
        "total_revenue": total_revenue,
    })





# ================= GET ROOMS =================
@api_view(['GET'])
def get_rooms(request):

    rooms = Room.objects.all()

    data = []

    for r in rooms:

        bookings = Booking.objects.filter(
            room=r,
            status="approved"
        )

        unavailable_dates = []

        for b in bookings:

            current = b.check_in

            while current <= b.check_out:
                unavailable_dates.append(str(current))
                current += timedelta(days=1)

        data.append({
            "id": r.id,
            "name": r.name,
            "price": r.price,
            "image": r.image.url if r.image else None,
            "unavailable_dates": unavailable_dates,
        })

    return Response(data)

# ================= ADD ROOM (ADMIN) =================

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_room(request):
    if not request.user.is_staff:
        return Response({"error": "Unauthorized"}, status=403)

    name = request.data.get("name")
    price = request.data.get("price")
    image = request.FILES.get("image")  # ✅ FILE HERE

    room = Room.objects.create(
        name=name,
        price=price,
        image=image
    )

    return Response({"message": "Room added"})


# ================= UPDATE ROOM =================
@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_room(request, id):
    if not request.user.is_staff:
        return Response({"error": "Unauthorized"}, status=403)

    try:
        room = Room.objects.get(id=id)

        room.name = request.data.get("name", room.name)
        room.price = request.data.get("price", room.price)

        # optional image update
        if request.FILES.get("image"):
            room.image = request.FILES.get("image")

        room.save()

        return Response({"message": "Room updated"})

    except Room.DoesNotExist:
        return Response({"error": "Room not found"}, status=404)


# ================= DELETE ROOM =================
@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_room(request, id):
    if not request.user.is_staff:
        return Response({"error": "Unauthorized"}, status=403)

    try:
        room = Room.objects.get(id=id)
        room.delete()
        return Response({"message": "Room deleted"})
    except Room.DoesNotExist:
        return Response({"error": "Room not found"}, status=404)
    
    
@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def pay_booking(request, booking_id):
    try:
        booking = Booking.objects.get(id=booking_id)

        booking.payment_method = request.data.get("payment_method")
        booking.reference_code = request.data.get("reference_code")
        booking.payment_status = request.data.get("payment_status")

        booking.save()

        return Response({"message": "Payment submitted"})

    except Booking.DoesNotExist:
        return Response({"error": "Booking not found"}, status=404)