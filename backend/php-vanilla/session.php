<?php
session_start();

// 세션 카운트 증가/조회 예제
if (!isset($_SESSION['count'])) {
    $_SESSION['count'] = 0;
}

$_SESSION['count']++;

header('Content-Type: application/json; charset=utf-8');
echo json_encode([
    'count' => $_SESSION['count'],
    'session_id' => session_id()
]);
?>

