package com.basecode.servlet;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.*;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@WebServlet("/users")
public class UsersServlet extends HttpServlet {
    
    private String getDbUrl() {
        String host = System.getenv("DB_HOST");
        if (host == null) host = "localhost";
        String port = System.getenv("DB_PORT");
        if (port == null) port = "3306";
        String dbName = System.getenv("DB_NAME");
        if (dbName == null) dbName = "basecode";
        return "jdbc:mysql://" + host + ":" + port + "/" + dbName + "?useSSL=false&serverTimezone=UTC&characterEncoding=UTF-8";
    }
    
    private String getDbUser() {
        return System.getenv("DB_USER") != null ? System.getenv("DB_USER") : "root";
    }
    
    private String getDbPassword() {
        return System.getenv("DB_PASSWORD") != null ? System.getenv("DB_PASSWORD") : "1234";
    }
    
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("application/json; charset=UTF-8");
        PrintWriter out = response.getWriter();
        
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            Connection conn = DriverManager.getConnection(getDbUrl(), getDbUser(), getDbPassword());
            
            PreparedStatement stmt = conn.prepareStatement("SELECT id, name, created_at FROM users ORDER BY id DESC");
            ResultSet rs = stmt.executeQuery();
            
            List<Map<String, Object>> users = new ArrayList<>();
            while (rs.next()) {
                Map<String, Object> user = new HashMap<>();
                user.put("id", rs.getInt("id"));
                user.put("name", rs.getString("name"));
                user.put("created_at", rs.getTimestamp("created_at").toString());
                users.add(user);
            }
            
            rs.close();
            stmt.close();
            conn.close();
            
            out.println("{");
            out.println("\"success\": true,");
            out.println("\"users\": [");
            for (int i = 0; i < users.size(); i++) {
                Map<String, Object> user = users.get(i);
                out.println("{");
                out.println("\"id\": " + user.get("id") + ",");
                out.println("\"name\": \"" + user.get("name") + "\",");
                out.println("\"created_at\": \"" + user.get("created_at") + "\"");
                out.print("}");
                if (i < users.size() - 1) out.println(",");
            }
            out.println("]");
            out.println("}");
            
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.println("{");
            out.println("\"success\": false,");
            out.println("\"error\": \"" + e.getMessage().replace("\"", "\\\"") + "\"");
            out.println("}");
        }
    }
    
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("application/json; charset=UTF-8");
        PrintWriter out = response.getWriter();
        
        String name = request.getParameter("name");
        if (name == null) {
            // JSON 요청 처리
            StringBuilder json = new StringBuilder();
            String line;
            while ((line = request.getReader().readLine()) != null) {
                json.append(line);
            }
            // 간단한 JSON 파싱 (실제로는 JSON 라이브러리 사용 권장)
            if (json.toString().contains("\"name\"")) {
                int start = json.indexOf("\"name\"") + 7;
                int end = json.indexOf("\"", start);
                if (end > start) {
                    name = json.substring(start, end);
                }
            }
        }
        
        if (name == null || name.isEmpty()) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            out.println("{");
            out.println("\"success\": false,");
            out.println("\"error\": \"name parameter is required\"");
            out.println("}");
            return;
        }
        
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            Connection conn = DriverManager.getConnection(getDbUrl(), getDbUser(), getDbPassword());
            
            PreparedStatement stmt = conn.prepareStatement("INSERT INTO users (name) VALUES (?)", Statement.RETURN_GENERATED_KEYS);
            stmt.setString(1, name);
            stmt.executeUpdate();
            
            ResultSet rs = stmt.getGeneratedKeys();
            int id = 0;
            if (rs.next()) {
                id = rs.getInt(1);
            }
            
            rs.close();
            stmt.close();
            conn.close();
            
            out.println("{");
            out.println("\"success\": true,");
            out.println("\"id\": " + id + ",");
            out.println("\"name\": \"" + name + "\",");
            out.println("\"message\": \"User created successfully\"");
            out.println("}");
            
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.println("{");
            out.println("\"success\": false,");
            out.println("\"error\": \"" + e.getMessage().replace("\"", "\\\"") + "\"");
            out.println("}");
        }
    }
}

