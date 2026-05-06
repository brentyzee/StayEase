from django.urls import path
from . import views

urlpatterns = [
    path('signup/', views.signup),
    path('login/', views.login),
    path('booking/', views.create_booking),
    path('my-bookings/', views.my_bookings),

    path('admin-login/', views.admin_login),
    path('admin-dashboard/', views.admin_dashboard),
    path('admin-analytics/', views.admin_analytics),

    path('delete-booking/<int:id>/', views.delete_booking),
    path('update-booking/<int:id>/', views.update_booking_status),

    path('rooms/', views.get_rooms),
    path('add-room/', views.add_room),

    path('update-room/<int:id>/', views.update_room),
    path('delete-room/<int:id>/', views.delete_room),

    path("pay-booking/<int:booking_id>/", views.pay_booking),
]
