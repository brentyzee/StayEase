from django.urls import path
from . import views

urlpatterns = [
    path('signup/', views.signup),
    path('login/', views.login),
    path('booking/', views.create_booking),      # 👈 matches frontend
    path('my-bookings/', views.my_bookings),
    path('admin-login/', views.admin_login),
path('admin-dashboard/', views.admin_dashboard),
path('admin/delete-booking/<int:id>/', views.delete_booking),
path('admin/update-booking/<int:id>/', views.update_booking_status),
path('admin/analytics/', views.admin_analytics),
]