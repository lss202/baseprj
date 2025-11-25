# Vue CDN Basecode

Vue.js 3와 Vue Router를 CDN으로 사용한 프론트엔드 베이스코드입니다.

## 특징

- 빌드 도구 없이 단일 HTML 파일로 구성
- Vue.js 3와 Vue Router를 CDN으로 로드
- 즉시 실행 가능

## 실행 방법

1. 프로젝트 디렉토리로 이동:
```bash
cd basecodes/frontend/vue-cdn
```

2. 브라우저에서 `index.html` 파일을 직접 열거나, 로컬 서버 실행:
```bash
# Python 3
python -m http.server 8000

# 또는 Node.js http-server 사용
npx http-server -p 8000
```

3. 브라우저에서 접속:
- http://localhost:8000

## 기능

- Vue.js 3 Composition API
- Vue Router를 사용한 클라이언트 사이드 라우팅
- 해시 기반 라우팅
- 빌드 과정 없이 즉시 실행 가능

## 파일 구조

```
vue-cdn/
  index.html    # 모든 코드가 포함된 단일 파일
  README.md     # 이 파일
```

