# PHP Vanilla Basecode

PHP 내장 서버를 사용하는 간단한 백엔드 베이스코드입니다.

## 요구사항

- PHP 7.4 이상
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
```

Windows PowerShell:
```powershell
$env:DB_HOST="localhost"
$env:DB_PORT="3306"
$env:DB_NAME="basecode"
$env:DB_USER="root"
$env:DB_PASSWORD="1234"
```

## 실행 방법

1. 프로젝트 디렉토리로 이동:
```bash
cd basecodes/backend/php-vanilla
```

2. PHP 내장 서버 실행:
```bash
php -S localhost:8001
```

3. 브라우저에서 접속:
- http://localhost:8001/index.php
- http://localhost:8001/hello.php
- http://localhost:8001/session.php
- http://localhost:8001/db_select.php
- http://localhost:8001/db_insert.php (POST 요청 필요)

## 엔드포인트

- `GET /hello.php` - Hello World 출력
- `GET /index.php` - index.html 렌더링
- `GET /session.php` - 세션 카운트 조회/증가 (JSON 응답)
- `GET /db_select.php` - users 테이블 조회 (JSON 응답)
- `POST /db_insert.php?name=홍길동` - users 테이블에 데이터 추가 (JSON 응답)

## 테스트

### cURL로 테스트:

```bash
# Hello World
curl http://localhost:8001/hello.php

# Session
curl http://localhost:8001/session.php

# DB Select
curl http://localhost:8001/db_select.php

# DB Insert
curl -X POST "http://localhost:8001/db_insert.php" -d "name=홍길동"
```

