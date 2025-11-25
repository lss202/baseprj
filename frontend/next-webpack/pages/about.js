import Link from 'next/link';
import Head from 'next/head';

export default function About({ serverTime }) {
  return (
    <>
      <Head>
        <title>Next.js Basecode - About</title>
      </Head>
      <div>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
        </nav>
        <h1>About 페이지</h1>
        <p>이 프로젝트는 Next.js를 사용하여 구현되었습니다.</p>
        <p>Next.js는 React 기반의 SSR(Server-Side Rendering) 프레임워크입니다.</p>
        <p>이 페이지는 서버에서 렌더링되었습니다.</p>
        {serverTime && (
          <p>서버 렌더링 시간: {serverTime}</p>
        )}
        <p>Home 링크를 클릭하여 메인 페이지로 돌아갈 수 있습니다.</p>
      </div>
    </>
  );
}

// SSR 예제: getServerSideProps
export async function getServerSideProps(context) {
  const serverTime = new Date().toISOString();
  
  return {
    props: {
      serverTime
    }
  };
}

