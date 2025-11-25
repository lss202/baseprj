"""
ASGI config for basecode project.
"""
import os

from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'basecode.settings')

application = get_asgi_application()

