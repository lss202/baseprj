package com.basecode.controller;

import com.basecode.entity.User;
import com.basecode.repository.UserRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
public class BasecodeController {

    @Autowired
    private UserRepository userRepository;

    /**
     * Hello World 출력
     */
    @GetMapping("/hello")
    @ResponseBody
    public String hello() {
        return "Hello World";
    }

    /**
     * index.html 렌더링 (Thymeleaf)
     */
    @GetMapping("/")
    public String index(org.springframework.ui.Model model) {
        // Thymeleaf 템플릿에 변수 전달 예제
        model.addAttribute("serverTime", java.time.LocalDateTime.now().format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")));
        model.addAttribute("frameworkName", "SpringBoot");
        return "index";
    }

    /**
     * 세션 카운트 증가/조회
     */
    @GetMapping("/session")
    @ResponseBody
    public ResponseEntity<Map<String, Object>> session(HttpSession session) {
        Integer count = (Integer) session.getAttribute("count");
        if (count == null) {
            count = 0;
        }
        count++;
        session.setAttribute("count", count);

        Map<String, Object> response = new HashMap<>();
        response.put("count", count);
        response.put("session_id", session.getId());
        return ResponseEntity.ok(response);
    }

    /**
     * users 테이블 조회
     */
    @GetMapping("/users")
    @ResponseBody
    public ResponseEntity<Map<String, Object>> getUsers() {
        try {
            List<User> users = userRepository.findAllByOrderByIdDesc();
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("users", users);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("error", e.getMessage());
            return ResponseEntity.status(500).body(response);
        }
    }

    /**
     * users 테이블에 데이터 추가
     */
    @PostMapping("/users")
    @ResponseBody
    public ResponseEntity<Map<String, Object>> createUser(@RequestBody Map<String, String> request) {
        String name = request.get("name");
        if (name == null || name.isEmpty()) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("error", "name parameter is required");
            return ResponseEntity.badRequest().body(response);
        }

        try {
            User user = new User();
            user.setName(name);
            User savedUser = userRepository.save(user);

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("id", savedUser.getId());
            response.put("name", savedUser.getName());
            response.put("message", "User created successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("error", e.getMessage());
            return ResponseEntity.status(500).body(response);
        }
    }
}

