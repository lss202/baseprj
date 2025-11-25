# Node Express Basecode

Node.js Express 프레임워크를 사용한 백엔드 베이스코드입니다.

## 요구사항

- Node.js 16 이상
- npm 또는 yarn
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
cd basecodes/backend/node-express
```

2. 의존성 설치:
```bash
npm install
```

3. 환경 변수 설정 (선택사항):
```bash
cp .env.example .env
```

`.env` 파일을 수정하여 데이터베이스 설정을 변경할 수 있습니다:
```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=basecode
DB_USER=root
DB_PASSWORD=1234
SESSION_SECRET=your_secret
```

4. 서버 실행:
```bash
npm run dev
```

또는

```bash
npm start
```

기본적으로 `http://localhost:3000`에서 실행됩니다.

## 엔드포인트

- `GET /hello` - Hello World 출력
- `GET /` - index.ejs 렌더링 (EJS 템플릿)
- `GET /session` - 세션 카운트 조회/증가 (JSON 응답)
- `GET /users` - users 테이블 조회 (JSON 응답)
- `POST /users` - users 테이블에 데이터 추가 (JSON 응답)

## EJS 템플릿 렌더링

이 프로젝트는 EJS(Embedded JavaScript) 템플릿 엔진을 사용하여 서버 사이드 HTML 렌더링을 제공합니다.

- EJS 파일 위치: `views/index.ejs`
- 템플릿 변수 전달 및 조건문 예제 포함

## 테스트

### cURL로 테스트:

```bash
# Hello World
curl http://localhost:3000/hello

# Session
curl http://localhost:3000/session

# DB Select
curl http://localhost:3000/users

# DB Insert
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"홍길동"}'
```

