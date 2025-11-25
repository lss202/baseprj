# Flask Basecode

Flask 프레임워크를 사용한 백엔드 베이스코드입니다.

## 요구사항

- Python 3.8 이상
- pip
- MySQL/MariaDB

## 데이터베이스 설정

MySQL에 데이터베이스와 테이블을 생성합니다:

```sql
CREATE DATABASE basecode;
USE basecode;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 환경 변수 설정 (선택사항)

환경 변수를 설정하지 않으면 기본값이 사용됩니다:

```bash
export DB_HOST=localhost
export DB_PORT=3306
export DB_NAME=basecode
export DB_USER=root
export DB_PASSWORD=1234
export SESSION_SECRET=your_secret
```

Windows PowerShell:
```powershell
$env:DB_HOST="localhost"
$env:DB_PORT="3306"
$env:DB_NAME="basecode"
$env:DB_USER="root"
$env:DB_PASSWORD="1234"
$env:SESSION_SECRET="your_secret"
```

## 설치 및 실행

1. 프로젝트 디렉토리로 이동:
```bash
cd basecodes/backend/flask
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

5. 서버 실행:
```bash
python app.py
```

기본적으로 `http://localhost:5000`에서 실행됩니다.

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
curl http://localhost:5000/hello

# Session
curl http://localhost:5000/session

# DB Select
curl http://localhost:5000/users

# DB Insert
curl -X POST http://localhost:5000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"홍길동"}'
```

