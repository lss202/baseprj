<?php
// index.html 렌더링 (PHP 변수 전달 예제)
$server_time = date('Y-m-d H:i:s');
$framework_name = 'PHP Vanilla';

// 변수를 HTML에 전달하기 위해 출력 버퍼링 사용
ob_start();
include 'views/index.html';
$content = ob_get_clean();

// 변수 치환
$content = str_replace('{{server_time}}', $server_time, $content);
$content = str_replace('{{framework_name}}', $framework_name, $content);
$content = str_replace('{{2 + 3}}', (2 + 3), $content);

echo $content;
?>

