import Link from 'next/link';
import Head from 'next/head';
import { useState } from 'react';

export default function Home() {
  const [users, setUsers] = useState([]);
  const [newUserName, setNewUserName] = useState('');

  const addUser = () => {
    if (newUserName.trim()) {
      setUsers([...users, {
        id: Date.now(),
        name: newUserName.trim()
      }]);
      setNewUserName('');
    }
  };

  const removeUser = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  return (
    <>
      <Head>
        <title>Next.js Basecode - Home</title>
      </Head>
      <div>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
        </nav>
        <h1>Home 페이지</h1>
        <p>이것은 Next.js로 구현된 SPA 예제입니다.</p>
        <p>Next.js의 Link 컴포넌트를 사용한 클라이언트 사이드 라우팅이 구현되어 있습니다.</p>
        <p>About 링크를 클릭하여 다른 페이지로 이동할 수 있습니다.</p>
        
        <div className="render-example">
          <h2>프론트엔드 렌더링 예제 (React Hooks)</h2>
          <div className="input-section">
            <input
              type="text"
              value={newUserName}
              onChange={(e) => setNewUserName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addUser()}
              placeholder="사용자 이름 입력"
              className="user-input"
            />
            <button onClick={addUser} className="add-btn">추가</button>
          </div>
          <ul className="user-list">
            {users.length === 0 ? (
              <li className="empty-message">사용자 목록이 비어있습니다</li>
            ) : (
              users.map(user => (
                <li key={user.id} className="user-item">
                  {user.name}
                  <button onClick={() => removeUser(user.id)} className="remove-btn">삭제</button>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </>
  );
}

// SSR 예제: getServerSideProps
export async function getServerSideProps(context) {
  // 서버 사이드에서 데이터를 가져올 수 있습니다
  const serverTime = new Date().toISOString();
  
  return {
    props: {
      serverTime
    }
  };
}

