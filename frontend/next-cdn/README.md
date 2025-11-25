# Next CDN Basecode

Next.js의 SSR(Server-Side Rendering) 개념을 데모로 구현한 프로젝트입니다.

## 특징

- Next.js는 CDN 단일 HTML로 구현할 수 없으므로, 미니 서버를 통해 SSR 흐름을 보여줍니다
- 서버에서 HTML을 동적으로 생성하여 클라이언트에 전달하는 SSR 개념 데모
- 실제 Next.js의 `getServerSideProps`와 유사한 동작 방식

## 요구사항

- Node.js 14 이상

## 실행 방법

1. 프로젝트 디렉토리로 이동:
```bash
cd basecodes/frontend/next-cdn
```

2. 서버 실행:
```bash
node server.js
```

또는

```bash
npm start
```

3. 브라우저에서 접속:
- http://localhost:3000
- http://localhost:3000/page/home (SSR 예제)
- http://localhost:3000/page/about (SSR 예제)

## SSR 동작 방식

1. 클라이언트가 `/page/home` 또는 `/page/about` 경로로 요청
2. 서버가 요청을 받아 동적으로 HTML 생성
3. 서버 렌더링 시간 등 서버 사이드 데이터를 HTML에 포함
4. 완성된 HTML을 클라이언트에 전달

이것이 Next.js의 SSR 동작 방식입니다.

## 파일 구조

```
next-cdn/
  server.js      # SSR 서버
  index.html     # 메인 페이지
  package.json
  README.md      # 이 파일
```

## 참고사항

- 이것은 Next.js의 실제 구현이 아닌, SSR 개념을 이해하기 위한 데모입니다
- 실제 Next.js 프로젝트는 `next-webpack` 폴더를 참고하세요

