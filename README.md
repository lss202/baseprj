# Basecodes - 백엔드 & 프론트엔드 베이스 프로젝트

이 저장소는 다양한 백엔드와 프론트엔드 기술 스택의 학습/레퍼런스용 최소 동작 베이스 프로젝트 모음입니다.

## 📁 프로젝트 구조

```
basecodes/
  backend/
    java-servlet/     # Java Servlet/JSP
    php-vanilla/      # PHP Vanilla
    laravel/          # Laravel (PHP)
    node-express/     # Node.js Express
    springboot/       # SpringBoot (Java)
    flask/            # Flask (Python)
    django/           # Django (Python)
  frontend/
    es6-vanilla/      # ES6 Vanilla JavaScript
    vue-webpack/      # Vue.js + Webpack
    react-webpack/    # React + Webpack
    next-webpack/     # Next.js
    vue-cdn/          # Vue.js CDN
    react-cdn/        # React CDN
    next-cdn/         # Next.js SSR 개념 데모
```

---

## 🔧 공통 데이터베이스 설정

모든 백엔드 프로젝트는 MySQL/MariaDB를 사용합니다.

### 데이터베이스 생성

```sql
CREATE DATABASE basecode CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE basecode;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 공통 환경 변수

각 백엔드 프로젝트는 다음 환경 변수를 사용합니다 (기본값 제공):

```
DB_HOST=localhost
DB_PORT=3306
DB_NAME=basecode
DB_USER=root
DB_PASSWORD=1234
SESSION_SECRET=your_secret
```

---

## 🚀 백엔드 프로젝트

### 0. Java Servlet/JSP

**위치:** `backend/java-servlet/`

**요구사항:**
- Java 11 이상
- Maven 3.6 이상
- Tomcat 9 이상 (또는 Maven Tomcat 플러그인)
- MySQL/MariaDB

**실행 방법:**
```bash
cd backend/java-servlet
mvn clean package
mvn tomcat7:run
```

**접속:** http://localhost:8080

**엔드포인트:**
- `GET /hello` - Hello World
- `GET /` - index.jsp 렌더링 (JSP 템플릿)
- `GET /session` - 세션 카운트
- `GET /users` - users 조회
- `POST /users` - users 추가

**템플릿 렌더링:** JSP (JavaServer Pages) 템플릿 엔진 사용

**자세한 내용:** [backend/java-servlet/README.md](backend/java-servlet/README.md)

---

### 1. PHP Vanilla

**위치:** `backend/php-vanilla/`

**요구사항:**
- PHP 7.4 이상
- MySQL/MariaDB

**실행 방법:**
```bash
cd backend/php-vanilla
php -S localhost:8001
```

**접속:** http://localhost:8001

**엔드포인트:**
- `GET /hello.php` - Hello World
- `GET /index.php` - index.html 렌더링 (PHP 변수 전달)
- `GET /session.php` - 세션 카운트
- `GET /db_select.php` - users 조회
- `POST /db_insert.php` - users 추가

**템플릿 렌더링:** PHP include와 변수 치환 사용

**자세한 내용:** [backend/php-vanilla/README.md](backend/php-vanilla/README.md)

---

### 2. Laravel

**위치:** `backend/laravel/`

**요구사항:**
- PHP 8.1 이상
- Composer
- MySQL/MariaDB

**실행 방법:**
```bash
cd backend/laravel
composer install
cp .env.example .env
php artisan key:generate
php artisan serve
```

**접속:** http://localhost:8000

**엔드포인트:**
- `GET /hello` - Hello World
- `GET /` - index.blade.php 렌더링 (Blade 템플릿)
- `GET /session` - 세션 카운트
- `GET /users` - users 조회
- `POST /users` - users 추가

**템플릿 렌더링:** Laravel Blade 템플릿 엔진 사용

**자세한 내용:** [backend/laravel/README.md](backend/laravel/README.md)

---

### 3. Node Express

**위치:** `backend/node-express/`

**요구사항:**
- Node.js 16 이상
- npm 또는 yarn
- MySQL/MariaDB

**실행 방법:**
```bash
cd backend/node-express
npm install
npm run dev
```

**접속:** http://localhost:3000

**엔드포인트:**
- `GET /hello` - Hello World
- `GET /` - index.ejs 렌더링 (EJS 템플릿)
- `GET /session` - 세션 카운트
- `GET /users` - users 조회
- `POST /users` - users 추가

**템플릿 렌더링:** EJS(Embedded JavaScript) 템플릿 엔진 사용

**자세한 내용:** [backend/node-express/README.md](backend/node-express/README.md)

---

### 4. SpringBoot

**위치:** `backend/springboot/`

**요구사항:**
- Java 17 이상
- Gradle 8.0 이상
- MySQL/MariaDB

**실행 방법:**
```bash
cd backend/springboot
./gradlew bootRun
```

Windows:
```powershell
.\gradlew.bat bootRun
```

**접속:** http://localhost:8080

**엔드포인트:**
- `GET /hello` - Hello World
- `GET /` - index.html 렌더링 (Thymeleaf 템플릿)
- `GET /session` - 세션 카운트
- `GET /users` - users 조회
- `POST /users` - users 추가

**템플릿 렌더링:** Thymeleaf 템플릿 엔진 사용

**자세한 내용:** [backend/springboot/README.md](backend/springboot/README.md)

---

### 5. Flask

**위치:** `backend/flask/`

**요구사항:**
- Python 3.8 이상
- pip
- MySQL/MariaDB

**실행 방법:**
```bash
cd backend/flask
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

**접속:** http://localhost:5000

**엔드포인트:**
- `GET /hello` - Hello World
- `GET /` - index.html 렌더링 (Jinja2 템플릿)
- `GET /session` - 세션 카운트
- `GET /users` - users 조회
- `POST /users` - users 추가

**템플릿 렌더링:** Jinja2 템플릿 엔진 사용

**자세한 내용:** [backend/flask/README.md](backend/flask/README.md)

---

### 6. Django

**위치:** `backend/django/`

**요구사항:**
- Python 3.8 이상
- pip
- MySQL/MariaDB
- MySQL 개발 라이브러리

**실행 방법:**
```bash
cd backend/django
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

**접속:** http://localhost:8000

**엔드포인트:**
- `GET /hello` - Hello World
- `GET /` - index.html 렌더링 (Django 템플릿)
- `GET /session` - 세션 카운트
- `GET /users` - users 조회
- `POST /users` - users 추가

**템플릿 렌더링:** Django 템플릿 엔진 사용

**자세한 내용:** [backend/django/README.md](backend/django/README.md)

---

## 🎨 프론트엔드 프로젝트

### 1. ES6 Vanilla

**위치:** `frontend/es6-vanilla/`

**요구사항:**
- 로컬 서버 (Python 또는 Node.js)

**실행 방법:**
```bash
cd frontend/es6-vanilla
python -m http.server 8000
# 또는
npx http-server -p 8000
```

**접속:** http://localhost:8000

**기능:**
- 프레임워크 없이 순수 JavaScript
- 해시 기반 라우팅
- Home/About 페이지
- 프론트엔드 렌더링 예제 (document.querySelector 사용)

**프론트엔드 렌더링:** document.querySelector를 사용한 DOM 조작 및 동적 리스트 렌더링

**자세한 내용:** [frontend/es6-vanilla/README.md](frontend/es6-vanilla/README.md)

---

### 2. Vue Webpack

**위치:** `frontend/vue-webpack/`

**요구사항:**
- Node.js 16 이상
- npm 또는 yarn

**실행 방법:**
```bash
cd frontend/vue-webpack
npm install
npm run dev
```

**접속:** http://localhost:8080

**기능:**
- Vue.js 3
- Vue Router
- Webpack 빌드
- Home/About 페이지
- 프론트엔드 렌더링 예제 (Vue 반응형)

**프론트엔드 렌더링:** Vue Composition API, 반응형 데이터(ref), v-for를 사용한 동적 리스트 렌더링

**자세한 내용:** [frontend/vue-webpack/README.md](frontend/vue-webpack/README.md)

---

### 3. React Webpack

**위치:** `frontend/react-webpack/`

**요구사항:**
- Node.js 16 이상
- npm 또는 yarn

**실행 방법:**
```bash
cd frontend/react-webpack
npm install
npm run dev
```

**접속:** http://localhost:3000

**기능:**
- React 18
- React Router
- Webpack 빌드
- Home/About 페이지
- 프론트엔드 렌더링 예제 (React Hooks)

**프론트엔드 렌더링:** React Hooks(useState)를 사용한 상태 관리 및 동적 리스트 렌더링

**자세한 내용:** [frontend/react-webpack/README.md](frontend/react-webpack/README.md)

---

### 4. Next Webpack

**위치:** `frontend/next-webpack/`

**요구사항:**
- Node.js 16 이상
- npm 또는 yarn

**실행 방법:**
```bash
cd frontend/next-webpack
npm install
npm run dev
```

**접속:** http://localhost:3000

**기능:**
- Next.js
- SSR (Server-Side Rendering)
- Pages Router
- Home/About 페이지 (SSR 예제)
- 프론트엔드 렌더링 예제 (React Hooks)

**프론트엔드 렌더링:** React Hooks를 사용한 클라이언트 사이드 상태 관리 및 동적 렌더링

**자세한 내용:** [frontend/next-webpack/README.md](frontend/next-webpack/README.md)

---

### 5. Vue CDN

**위치:** `frontend/vue-cdn/`

**요구사항:**
- 로컬 서버 (Python 또는 Node.js)

**실행 방법:**
```bash
cd frontend/vue-cdn
python -m http.server 8000
# 또는
npx http-server -p 8000
```

**접속:** http://localhost:8000

**기능:**
- Vue.js 3 CDN
- Vue Router CDN
- 빌드 도구 없이 단일 HTML 파일
- Home/About 페이지
- 프론트엔드 렌더링 예제 (Vue 반응형)

**프론트엔드 렌더링:** Vue Options API, 반응형 데이터 및 v-for를 사용한 동적 리스트 렌더링

**자세한 내용:** [frontend/vue-cdn/README.md](frontend/vue-cdn/README.md)

---

### 6. React CDN

**위치:** `frontend/react-cdn/`

**요구사항:**
- 로컬 서버 (Python 또는 Node.js)

**실행 방법:**
```bash
cd frontend/react-cdn
python -m http.server 8000
# 또는
npx http-server -p 8000
```

**접속:** http://localhost:8000

**기능:**
- React 18 CDN
- Babel Standalone (JSX 변환)
- 빌드 도구 없이 단일 HTML 파일
- 해시 기반 라우팅
- Home/About 페이지
- 프론트엔드 렌더링 예제 (React Hooks)

**프론트엔드 렌더링:** React Hooks(useState)를 사용한 상태 관리 및 동적 리스트 렌더링

**자세한 내용:** [frontend/react-cdn/README.md](frontend/react-cdn/README.md)

---

### 7. Next CDN

**위치:** `frontend/next-cdn/`

**요구사항:**
- Node.js 14 이상

**실행 방법:**
```bash
cd frontend/next-cdn
node server.js
# 또는
npm start
```

**접속:** http://localhost:3000

**기능:**
- Next.js SSR 개념 데모
- 서버 사이드 HTML 생성
- 미니 서버를 통한 SSR 흐름 시연

**자세한 내용:** [frontend/next-cdn/README.md](frontend/next-cdn/README.md)

---

## 📝 공통 기능

모든 백엔드 프로젝트는 다음 기능을 제공합니다:

1. ✅ **Hello World 출력**
2. ✅ **기본 index.html 렌더링**
3. ✅ **Session 관리 예제**
4. ✅ **DB 접근: SELECT 예제**
5. ✅ **DB 접근: INSERT 예제**
6. ✅ **프레임워크별 백엔드 렌더링(SSR/템플릿) 예제**

### 템플릿 엔진별 HTML 렌더링 지원

각 백엔드 프레임워크는 고유한 템플릿 엔진을 사용하여 HTML 렌더링을 지원합니다:

- **Java Servlet/JSP**: JSP (JavaServer Pages) - JSP 표현식 및 EL 사용
- **PHP Vanilla**: PHP include 및 변수 치환
- **Laravel**: Blade 템플릿 엔진 - 변수 전달 및 조건문 예제
- **Node Express**: EJS (Embedded JavaScript) 템플릿 엔진
- **SpringBoot**: Thymeleaf 템플릿 엔진 - 변수 전달 및 조건문 예제
- **Flask**: Jinja2 템플릿 엔진 - 변수 전달 및 조건문 예제
- **Django**: Django 템플릿 엔진 - 변수 전달 및 필터 예제

모든 프론트엔드 프로젝트는 다음 기능을 제공합니다:

1. ✅ **Router-link 활용 예제**
2. ✅ **프론트엔드 렌더링 예제**
3. ✅ **라우팅 페이지 2개 이상 (Home, About)**

### 프론트엔드 렌더링 방식별 지원

각 프론트엔드 프레임워크는 고유한 렌더링 방식을 사용합니다:

- **ES6 Vanilla**: `document.querySelector`를 사용한 DOM 직접 조작 및 동적 리스트 렌더링
- **Vue (Webpack/CDN)**: Vue 반응형 시스템 (Composition API 또는 Options API), `v-for` 디렉티브를 사용한 동적 렌더링
- **React (Webpack/CDN)**: React Hooks (`useState`)를 사용한 상태 관리 및 조건부 렌더링
- **Next.js**: React Hooks를 사용한 클라이언트 사이드 렌더링 (SSR과 함께 사용)

---

## 🧪 테스트

### 백엔드 API 테스트 (cURL 예제)

```bash
# Hello World
curl http://localhost:PORT/hello

# Session
curl http://localhost:PORT/session

# DB Select
curl http://localhost:PORT/users

# DB Insert
curl -X POST http://localhost:PORT/users \
  -H "Content-Type: application/json" \
  -d '{"name":"홍길동"}'
```

각 프로젝트의 포트는 위의 실행 방법 섹션을 참고하세요.

---

## 📚 학습 목적

이 프로젝트들은 다음과 같은 목적으로 사용할 수 있습니다:

- 각 기술 스택의 기본 구조 이해
- 프레임워크별 공통 기능 구현 방법 비교
- 학습 및 레퍼런스 자료
- 새로운 프로젝트의 시작점

---

## ⚠️ 주의사항

- 모든 프로젝트는 **학습/레퍼런스용**으로 제작되었습니다
- 프로덕션 환경에서 사용하기 전에 보안 및 성능 최적화가 필요합니다
- 환경 변수는 기본값이 제공되지만, 실제 환경에 맞게 수정하세요
- 데이터베이스 연결 정보는 보안에 주의하세요

---

## 📄 라이선스

MIT License

---

## 🤝 기여

이 프로젝트는 학습 목적으로 제작되었습니다. 개선 사항이나 버그 리포트는 언제든 환영합니다!

