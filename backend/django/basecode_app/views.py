from django.shortcuts import render
from django.http import JsonResponse, HttpResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from .models import User
import json

@require_http_methods(["GET"])
def hello(request):
    """Hello World 출력"""
    return HttpResponse('Hello World', content_type='text/plain')

@require_http_methods(["GET"])
def index(request):
    """index.html 렌더링 (Django 템플릿)"""
    from datetime import datetime
    # Django 템플릿에 변수 전달 예제
    context = {
        'server_time': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
        'framework_name': 'Django'
    }
    return render(request, 'index.html', context)

@require_http_methods(["GET"])
def session_handler(request):
    """세션 카운트 증가/조회"""
    count = request.session.get('count', 0)
    count += 1
    request.session['count'] = count
    
    return JsonResponse({
        'count': count,
        'session_id': request.session.session_key
    })

@csrf_exempt
@require_http_methods(["GET", "POST"])
def users(request):
    """users 테이블 조회 및 추가"""
    if request.method == 'GET':
        try:
            users_list = User.objects.all().values('id', 'name', 'created_at')
            return JsonResponse({
                'success': True,
                'users': list(users_list)
            })
        except Exception as e:
            return JsonResponse({
                'success': False,
                'error': str(e)
            }, status=500)
    
    elif request.method == 'POST':
        try:
            data = json.loads(request.body) if request.body else {}
            name = data.get('name')
            
            if not name:
                return JsonResponse({
                    'success': False,
                    'error': 'name parameter is required'
                }, status=400)
            
            user = User.objects.create(name=name)
            return JsonResponse({
                'success': True,
                'id': user.id,
                'name': user.name,
                'message': 'User created successfully'
            })
        except Exception as e:
            return JsonResponse({
                'success': False,
                'error': str(e)
            }, status=500)

