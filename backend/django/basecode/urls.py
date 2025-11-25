"""
basecode URL Configuration
"""
from django.contrib import admin
from django.urls import path
from basecode_app import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('hello', views.hello, name='hello'),
    path('', views.index, name='index'),
    path('session', views.session_handler, name='session'),
    path('users', views.users, name='users'),
]

