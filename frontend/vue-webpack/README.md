# Vue Webpack Basecode

Vue.js 3와 Webpack을 사용한 프론트엔드 베이스코드입니다.

## 요구사항

- Node.js 16 이상
- npm 또는 yarn

## 설치 및 실행

1. 프로젝트 디렉토리로 이동:
```bash
cd basecodes/frontend/vue-webpack
```

2. 의존성 설치:
```bash
npm install
```

3. 개발 서버 실행:
```bash
npm run dev
```

기본적으로 `http://localhost:8080`에서 실행됩니다.

4. 프로덕션 빌드:
```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

## 기능

- Vue.js 3 Composition API
- Vue Router를 사용한 클라이언트 사이드 라우팅
- Webpack을 통한 모듈 번들링
- Hot Module Replacement (HMR)

## 파일 구조

```
vue-webpack/
  public/
    index.html       # HTML 템플릿
  src/
    views/           # 페이지 컴포넌트
      Home.vue
      About.vue
    App.vue          # 루트 컴포넌트
    main.js          # 진입점
    router/          # 라우터 설정
      index.js
    style.css        # 전역 스타일
  webpack.config.js  # Webpack 설정
  package.json
```

