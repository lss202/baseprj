<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Java Servlet/JSP Basecode</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
            background-color: #f5f5f5;
        }
        .container {
            background: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        h1 {
            color: #333;
        }
        .endpoint {
            margin: 20px 0;
            padding: 15px;
            background: #f9f9f9;
            border-left: 4px solid #ED8B00;
        }
        code {
            background: #e8e8e8;
            padding: 2px 6px;
            border-radius: 3px;
        }
        .template-example {
            margin-top: 20px;
            padding: 15px;
            background: #e8f4f8;
            border-radius: 4px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Java Servlet/JSP Basecode</h1>
        <p>이 프로젝트는 전통적인 Java Servlet/JSP로 구현된 백엔드 베이스코드입니다.</p>
        
        <div class="endpoint">
            <h3>엔드포인트 목록</h3>
            <ul>
                <li><code>GET /hello</code> - Hello World 출력</li>
                <li><code>GET /</code> - 이 페이지 렌더링 (JSP)</li>
                <li><code>GET /session</code> - 세션 카운트 조회/증가</li>
                <li><code>GET /users</code> - users 테이블 조회</li>
                <li><code>POST /users</code> - users 테이블에 데이터 추가</li>
            </ul>
        </div>
        
        <div class="template-example">
            <h3>JSP 템플릿 렌더링 예제</h3>
            <p>이 페이지는 JSP로 렌더링되었습니다.</p>
            <p><strong>서버 시간:</strong> <%= new java.util.Date() %></p>
            <p><strong>JSP 표현식 예제:</strong> 2 + 3 = ${2 + 3}</p>
            <p><strong>EL(Expression Language) 예제:</strong> 현재 요청 URI는 ${pageContext.request.requestURI}입니다.</p>
        </div>
    </div>
</body>
</html>

