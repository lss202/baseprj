# Laravel Basecode

Laravel 프레임워크를 사용한 백엔드 베이스코드입니다.

## 요구사항

- PHP 8.1 이상
- Composer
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

## 설치 및 실행

1. 프로젝트 디렉토리로 이동:
```bash
cd basecodes/backend/laravel
```

2. 의존성 설치:
```bash
composer install
```

3. 환경 변수 설정:
```bash
cp .env.example .env
```

4. `.env` 파일 수정 (필요시):
```env
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=basecode
DB_USERNAME=root
DB_PASSWORD=1234
```

5. 애플리케이션 키 생성:
```bash
php artisan key:generate
```

6. 서버 실행:
```bash
php artisan serve
```

기본적으로 `http://localhost:8000`에서 실행됩니다.

## 엔드포인트

- `GET /hello` - Hello World 출력
- `GET /` - index.blade.php 렌더링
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

