# React CDN Basecode

React 18을 CDN으로 사용한 프론트엔드 베이스코드입니다.

## 특징

- 빌드 도구 없이 단일 HTML 파일로 구성
- React 18을 CDN으로 로드
- Babel Standalone을 사용한 JSX 변환
- 해시 기반 라우팅 구현
- 즉시 실행 가능

## 실행 방법

1. 프로젝트 디렉토리로 이동:
```bash
cd basecodes/frontend/react-cdn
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

- React 18 Hooks (useState, useEffect)
- 해시 기반 라우팅
- JSX 문법 사용
- 빌드 과정 없이 즉시 실행 가능

## 파일 구조

```
react-cdn/
  index.html    # 모든 코드가 포함된 단일 파일
  README.md     # 이 파일
```

## 참고사항

- Babel Standalone을 사용하여 JSX를 변환하므로, 프로덕션 환경에서는 빌드 도구 사용을 권장합니다.
- 개발 환경에서만 사용하거나, 학습 목적으로 적합합니다.

