<template>
  <div>
    <h1>Home 페이지</h1>
    <p>이것은 Vue.js 3와 Webpack으로 구현된 SPA 예제입니다.</p>
    <p>Vue Router를 사용한 클라이언트 사이드 라우팅이 구현되어 있습니다.</p>
    <p>About 링크를 클릭하여 다른 페이지로 이동할 수 있습니다.</p>
    
    <div class="render-example">
      <h2>프론트엔드 렌더링 예제 (Vue 반응형)</h2>
      <div class="input-section">
        <input 
          v-model="newUserName" 
          @keypress.enter="addUser"
          type="text" 
          placeholder="사용자 이름 입력"
          class="user-input"
        >
        <button @click="addUser" class="add-btn">추가</button>
      </div>
      <ul class="user-list">
        <li v-if="users.length === 0" class="empty-message">
          사용자 목록이 비어있습니다
        </li>
        <li v-for="user in users" :key="user.id" class="user-item">
          {{ user.name }}
          <button @click="removeUser(user.id)" class="remove-btn">삭제</button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'Home',
  setup() {
    const users = ref([])
    const newUserName = ref('')
    
    function addUser() {
      if (newUserName.value.trim()) {
        users.value.push({
          id: Date.now(),
          name: newUserName.value.trim()
        })
        newUserName.value = ''
      }
    }
    
    function removeUser(id) {
      users.value = users.value.filter(user => user.id !== id)
    }
    
    return {
      users,
      newUserName,
      addUser,
      removeUser
    }
  }
}
</script>

<style scoped>
.render-example {
  margin-top: 30px;
  padding: 20px;
  background: #f0f0f0;
  border-radius: 8px;
}

.input-section {
  margin-top: 15px;
  display: flex;
  gap: 10px;
}

.user-input {
  padding: 8px;
  width: 200px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.add-btn {
  padding: 8px 16px;
  background: #4CAF50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.add-btn:hover {
  background: #45a049;
}

.user-list {
  margin-top: 15px;
  list-style: none;
  padding: 0;
}

.user-item {
  padding: 8px;
  background: white;
  margin: 5px 0;
  border-radius: 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.empty-message {
  padding: 8px;
  background: white;
  margin: 5px 0;
  border-radius: 4px;
  text-align: center;
  color: #999;
}

.remove-btn {
  padding: 4px 8px;
  background: #f44336;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.remove-btn:hover {
  background: #da190b;
}
</style>

