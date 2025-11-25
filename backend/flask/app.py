from flask import Flask, render_template, request, jsonify, session
from flask_session import Session
import pymysql
import os
from datetime import timedelta, datetime

app = Flask(__name__)

# 세션 설정
app.config['SECRET_KEY'] = os.getenv('SESSION_SECRET', 'your_secret')
app.config['SESSION_TYPE'] = 'filesystem'
app.config['PERMANENT_SESSION_LIFETIME'] = timedelta(hours=2)
Session(app)

# 데이터베이스 연결 함수
def get_db_connection():
    return pymysql.connect(
        host=os.getenv('DB_HOST', 'localhost'),
        port=int(os.getenv('DB_PORT', 3306)),
        user=os.getenv('DB_USER', 'root'),
        password=os.getenv('DB_PASSWORD', '1234'),
        database=os.getenv('DB_NAME', 'basecode'),
        charset='utf8mb4',
        cursorclass=pymysql.cursors.DictCursor
    )

@app.route('/hello')
def hello():
    """Hello World 출력"""
    return 'Hello World', 200

@app.route('/')
def index():
    """index.html 렌더링 (Jinja2 템플릿)"""
    # Jinja2 템플릿에 변수 전달 예제
    server_time = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    framework_name = 'Flask'
    return render_template('index.html', 
                         server_time=server_time,
                         framework_name=framework_name)

@app.route('/session')
def session_handler():
    """세션 카운트 증가/조회"""
    if 'count' not in session:
        session['count'] = 0
    session['count'] += 1
    session.permanent = True
    
    return jsonify({
        'count': session['count'],
        'session_id': session.get('_id', 'N/A')
    })

@app.route('/users', methods=['GET'])
def get_users():
    """users 테이블 조회"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute('SELECT id, name, created_at FROM users ORDER BY id DESC')
        users = cursor.fetchall()
        cursor.close()
        conn.close()
        
        return jsonify({
            'success': True,
            'users': users
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/users', methods=['POST'])
def create_user():
    """users 테이블에 데이터 추가"""
    data = request.get_json()
    name = data.get('name') if data else request.form.get('name')
    
    if not name:
        return jsonify({
            'success': False,
            'error': 'name parameter is required'
        }), 400
    
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute('INSERT INTO users (name) VALUES (%s)', (name,))
        conn.commit()
        user_id = cursor.lastrowid
        cursor.close()
        conn.close()
        
        return jsonify({
            'success': True,
            'id': user_id,
            'name': name,
            'message': 'User created successfully'
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)

