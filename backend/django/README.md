# Django Basecode

Django 프레임워크를 사용한 백엔드 베이스코드입니다.

## 요구사항

- Python 3.8 이상
- pip
- MySQL/MariaDB
- MySQL 개발 라이브러리 (mysqlclient 설치에 필요)

## MySQL 개발 라이브러리 설치

### Windows
MySQL Connector/C를 설치하거나, 미리 컴파일된 wheel 파일을 사용하세요.

### Linux (Ubuntu/Debian)
```bash
sudo apt-get install python3-dev default-libmysqlclient-dev build-essential
```

### Mac
```bash
brew install mysql-client
export PATH="/usr/local/opt/mysql-client/bin:$PATH"
```

## 데이터베이스 설정

MySQL에 데이터베이스를 생성합니다:

```sql
CREATE DATABASE basecode CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Django는 마이그레이션을 통해 테이블을 자동으로 생성합니다.

## 환경 변수 설정 (선택사항)

환경 변수를 설정하지 않으면 기본값이 사용됩니다:

```bash
export DB_HOST=localhost
export DB_PORT=3306
export DB_NAME=basecode
export DB_USER=root
export DB_PASSWORD=1234
```

Windows PowerShell:
```powershell
$env:DB_HOST="localhost"
$env:DB_PORT="3306"
$env:DB_NAME="basecode"
$env:DB_USER="root"
$env:DB_PASSWORD="1234"
```

## 설치 및 실행

1. 프로젝트 디렉토리로 이동:
```bash
cd basecodes/backend/django
```

2. 가상환경 생성 (권장):
```bash
python -m venv venv
```

3. 가상환경 활성화:
```bash
# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

4. 의존성 설치:
```bash
pip install -r requirements.txt
```

5. 마이그레이션 실행:
```bash
python manage.py migrate
```

6. 서버 실행:
```bash
python manage.py runserver
```

기본적으로 `http://localhost:8000`에서 실행됩니다.

## 엔드포인트

- `GET /hello` - Hello World 출력
- `GET /` - index.html 렌더링
- `GET /session` - 세션 카운트 조회/증가 (JSON 응답)
- `GET /users` - users 테이블 조회 (JSON 응답)
- `POST /users` - users 테이블에 데이터 추가 (JSON 응답)

## 테스트

### cURL로 테스트:

```bash
# Hello World
curl http://localhost:8000/hello

# Session
curl http://localhost:8000/session

# DB Select
curl http://localhost:8000/users

# DB Insert
curl -X POST http://localhost:8000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"홍길동"}'
```

