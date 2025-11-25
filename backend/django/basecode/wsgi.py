"""
WSGI config for basecode project.
"""
import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'basecode.settings')

application = get_wsgi_application()

