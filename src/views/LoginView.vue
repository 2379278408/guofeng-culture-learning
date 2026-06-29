<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { loginUser } from '../utils/auth';

const router = useRouter();
const form = reactive({ username: '', password: '' });
const errorMessage = ref('');

function submit() {
  errorMessage.value = '';

  if (!form.username.trim() || !form.password.trim()) {
    errorMessage.value = '请完整输入账号和密码。';
    return;
  }

  try {
    loginUser({ username: form.username.trim(), password: form.password });
    router.push({ name: 'home' });
  } catch (error) {
    errorMessage.value = error.message;
  }
}
</script>

<template>
  <div class="auth-layout">
    <section class="auth-panel auth-copy">
      <p class="eyebrow">Final Project</p>
      <h1>进入你的国风学习空间</h1>
      <p>
        这个作品聚合每日语录、诗词学习、汉字释义、节日纪念与历史文化内容，适合课程展示和答辩演示。
      </p>
      <ul class="feature-list">
        <li>本地注册登录</li>
        <li>诗词与字典联动学习</li>
        <li>节日、黄历、历史一页呈现</li>
      </ul>
    </section>

    <section class="auth-panel auth-form-panel">
      <h2>登录</h2>
      <form class="auth-form" @submit.prevent="submit">
        <label>
          <span>用户名</span>
          <input v-model="form.username" type="text" placeholder="请输入用户名" />
        </label>
        <label>
          <span>密码</span>
          <input v-model="form.password" type="password" placeholder="请输入密码" />
        </label>
        <p v-if="errorMessage" class="form-error">{{ errorMessage }}</p>
        <button class="primary-button" type="submit">登录并开始学习</button>
      </form>

      <p class="form-footer">
        还没有账号？
        <button type="button" class="text-button" @click="router.push({ name: 'register' })">立即注册</button>
      </p>
    </section>
  </div>
</template>
