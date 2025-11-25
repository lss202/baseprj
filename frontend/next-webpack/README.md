# Next.js Basecode

Next.js를 사용한 프론트엔드 베이스코드입니다.

## 요구사항

- Node.js 16 이상
- npm 또는 yarn

## 설치 및 실행

1. 프로젝트 디렉토리로 이동:
```bash
cd basecodes/frontend/next-webpack
```

2. 의존성 설치:
```bash
npm install
```

3. 개발 서버 실행:
```bash
npm run dev
```

기본적으로 `http://localhost:3000`에서 실행됩니다.

4. 프로덕션 빌드:
```bash
npm run build
npm start
```

## 기능

- Next.js Pages Router
- SSR (Server-Side Rendering) 예제
- 클라이언트 사이드 라우팅
- getServerSideProps를 사용한 서버 사이드 데이터 페칭

## 파일 구조

```
next-webpack/
  pages/            # 페이지 라우트
    index.js        # Home 페이지 (SSR)
    about.js        # About 페이지 (SSR)
    _app.js         # 앱 래퍼
  styles/           # 스타일 파일
    globals.css
  next.config.js    # Next.js 설정
  package.json
```

## SSR 예제

각 페이지에서 `getServerSideProps`를 사용하여 서버 사이드에서 데이터를 가져옵니다. 이 함수는 매 요청마다 서버에서 실행되며, 반환된 props는 페이지 컴포넌트에 전달됩니다.

