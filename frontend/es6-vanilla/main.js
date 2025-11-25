// 간단한 SPA 라우터 구현
class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = '';
        this.init();
    }

    init() {
        // 해시 변경 이벤트 리스너
        window.addEventListener('hashchange', () => this.handleRoute());
        // 초기 로드 시 라우트 처리
        this.handleRoute();
    }

    // 라우트 등록
    route(path, component) {
        this.routes[path] = component;
    }

    // 현재 라우트 처리
    handleRoute() {
        const hash = window.location.hash.slice(1) || '/';
        this.currentRoute = hash;
        this.render();
    }

    // 컴포넌트 렌더링
    render() {
        const app = document.getElementById('app');
        const component = this.routes[this.currentRoute] || this.routes['/'];
        
        if (component) {
            app.innerHTML = component();
            
            // Home 페이지인 경우 이벤트 리스너 초기화
            if (this.currentRoute === '/') {
                setTimeout(initHomeEvents, 0);
            }
        }

        // 활성 링크 업데이트
        document.querySelectorAll('nav a').forEach(link => {
            const route = link.getAttribute('data-route');
            if (route === this.currentRoute) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
}

// 라우터 인스턴스 생성
const router = new Router();

// Home 컴포넌트
function Home() {
    return `
        <h1>Home 페이지</h1>
        <p>이것은 ES6 Vanilla JavaScript로 구현된 SPA 예제입니다.</p>
        <p>History API를 사용한 간단한 라우팅이 구현되어 있습니다.</p>
        <p>About 링크를 클릭하여 다른 페이지로 이동할 수 있습니다.</p>
        
        <div class="render-example" style="margin-top: 30px; padding: 20px; background: #f0f0f0; border-radius: 8px;">
            <h2>프론트엔드 렌더링 예제</h2>
            <div style="margin-top: 15px;">
                <input type="text" id="userName" placeholder="사용자 이름 입력" style="padding: 8px; margin-right: 10px; width: 200px;">
                <button id="addUserBtn" style="padding: 8px 16px; background: #4CAF50; color: white; border: none; border-radius: 4px; cursor: pointer;">추가</button>
            </div>
            <ul id="userList" style="margin-top: 15px; list-style: none; padding: 0;">
                <li style="padding: 8px; background: white; margin: 5px 0; border-radius: 4px;">사용자 목록이 여기에 표시됩니다</li>
            </ul>
        </div>
    `;
}

// Home 컴포넌트 마운트 후 이벤트 리스너 등록
function initHomeEvents() {
    const addBtn = document.getElementById('addUserBtn');
    const userNameInput = document.getElementById('userName');
    const userList = document.getElementById('userList');
    
    if (addBtn && userNameInput && userList) {
        let users = [];
        
        // 사용자 추가 함수
        function addUser() {
            const name = userNameInput.value.trim();
            if (name) {
                users.push({ id: Date.now(), name: name });
                userNameInput.value = '';
                renderUsers();
            }
        }
        
        // 사용자 목록 렌더링 (document.querySelector 사용)
        function renderUsers() {
            if (users.length === 0) {
                userList.innerHTML = '<li style="padding: 8px; background: white; margin: 5px 0; border-radius: 4px;">사용자 목록이 비어있습니다</li>';
            } else {
                userList.innerHTML = users.map(user => 
                    `<li style="padding: 8px; background: white; margin: 5px 0; border-radius: 4px;">
                        ${user.name} 
                        <button onclick="removeUser(${user.id})" style="float: right; padding: 4px 8px; background: #f44336; color: white; border: none; border-radius: 4px; cursor: pointer;">삭제</button>
                    </li>`
                ).join('');
            }
        }
        
        // 전역 함수로 등록 (인라인 이벤트 핸들러용)
        window.removeUser = function(id) {
            users = users.filter(user => user.id !== id);
            renderUsers();
        };
        
        addBtn.addEventListener('click', addUser);
        userNameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') addUser();
        });
        
        renderUsers();
    }
}

// About 컴포넌트
function About() {
    return `
        <h1>About 페이지</h1>
        <p>이 프로젝트는 프레임워크 없이 순수 JavaScript로 구현되었습니다.</p>
        <p>ES6 모듈 시스템과 해시 라우팅을 사용합니다.</p>
        <p>Home 링크를 클릭하여 메인 페이지로 돌아갈 수 있습니다.</p>
    `;
}

// 라우트 등록
router.route('/', Home);
router.route('/about', About);

