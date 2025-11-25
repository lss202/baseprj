# ES6 Vanilla Basecode

프레임워크 없이 순수 ES6 JavaScript로 구현된 프론트엔드 베이스코드입니다.

## 특징

- 프레임워크 없이 순수 JavaScript 사용
- ES6 모듈 시스템
- 해시 기반 라우팅
- 컴포넌트 함수 분리

## 실행 방법

1. 프로젝트 디렉토리로 이동:
```bash
cd basecodes/frontend/es6-vanilla
```

2. 로컬 서버 실행 (Python 사용):
```bash
# Python 3
python -m http.server 8000

# 또는 Node.js http-server 사용
npx http-server -p 8000
```

3. 브라우저에서 접속:
- http://localhost:8000

## 기능

- Home 페이지와 About 페이지 간 라우팅
- 해시 기반 네비게이션
- 활성 링크 하이라이트

## 파일 구조

```
es6-vanilla/
  index.html    # 메인 HTML 파일
  main.js       # 라우터 및 컴포넌트 로직
  README.md     # 이 파일
```

