# Java Servlet/JSP Basecode

전통적인 Java Servlet/JSP를 사용한 백엔드 베이스코드입니다.

## 요구사항

- Java 11 이상
- Maven 3.6 이상
- Tomcat 9 이상 (또는 Maven Tomcat 플러그인 사용)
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

## 설치 및 실행

### 방법 1: Maven Tomcat 플러그인 사용 (권장)

1. 프로젝트 디렉토리로 이동:
```bash
cd basecodes/backend/java-servlet
```

2. Maven으로 빌드 및 실행:
```bash
mvn clean package
mvn tomcat7:run
```

기본적으로 `http://localhost:8080`에서 실행됩니다.

### 방법 2: 외부 Tomcat 서버 사용

1. WAR 파일 빌드:
```bash
mvn clean package
```

2. 생성된 `target/java-servlet.war` 파일을 Tomcat의 `webapps` 디렉토리에 복사

3. Tomcat 서버 시작

## 엔드포인트

- `GET /hello` - Hello World 출력
- `GET /` - index.jsp 렌더링 (JSP 템플릿)
- `GET /session` - 세션 카운트 조회/증가 (JSON 응답)
- `GET /users` - users 테이블 조회 (JSON 응답)
- `POST /users` - users 테이블에 데이터 추가 (JSON 응답)

## JSP 템플릿 렌더링

이 프로젝트는 JSP(JavaServer Pages)를 사용하여 서버 사이드 HTML 렌더링을 제공합니다.

- JSP 파일 위치: `src/main/webapp/WEB-INF/views/index.jsp`
- JSP 표현식(`<%= %>`) 및 EL(Expression Language) 사용 예제 포함
- JSTL 태그 라이브러리 지원

## 테스트

### cURL로 테스트:

```bash
# Hello World
curl http://localhost:8080/hello

# Session
curl http://localhost:8080/session

# DB Select
curl http://localhost:8080/users

# DB Insert
curl -X POST http://localhost:8080/users \
  -H "Content-Type: application/json" \
  -d '{"name":"홍길동"}'
```

## 파일 구조

```
java-servlet/
  src/
    main/
      java/
        com/basecode/servlet/    # Servlet 클래스
      webapp/
        WEB-INF/
          views/
            index.jsp            # JSP 템플릿
          web.xml                # 웹 애플리케이션 설정
  pom.xml                        # Maven 설정
  README.md
```

