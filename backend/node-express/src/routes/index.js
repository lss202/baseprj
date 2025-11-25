const express = require('express');
const router = express.Router();
const path = require('path');
const db = require('../db');

/**
 * Hello World 출력
 */
router.get('/hello', (req, res) => {
  res.send('Hello World');
});

/**
 * index.html 렌더링 (EJS 템플릿)
 */
router.get('/', (req, res) => {
  // EJS 템플릿에 변수 전달 예제
  const serverTime = new Date().toLocaleString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  const frameworkName = 'Node Express';
  
  res.render('index', {
    server_time: serverTime,
    framework_name: frameworkName
  });
});

/**
 * 세션 카운트 증가/조회
 */
router.get('/session', (req, res) => {
  if (!req.session.count) {
    req.session.count = 0;
  }
  req.session.count++;

  res.json({
    count: req.session.count,
    session_id: req.session.id
  });
});

/**
 * users 테이블 조회
 */
router.get('/users', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, name, created_at FROM users ORDER BY id DESC'
    );
    res.json({
      success: true,
      users: rows
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * users 테이블에 데이터 추가
 */
router.post('/users', async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({
      success: false,
      error: 'name parameter is required'
    });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO users (name) VALUES (?)',
      [name]
    );
    res.json({
      success: true,
      id: result.insertId,
      name: name,
      message: 'User created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;

