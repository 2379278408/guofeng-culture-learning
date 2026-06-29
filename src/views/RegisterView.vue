<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { registerUser } from '../utils/auth';

const router = useRouter();
const form = reactive({ username: '', nickname: '', password: '', confirmPassword: '' });
const errorMessage = ref('');
const successMessage = ref('');

function submit() {
  errorMessage.value = '';
  successMessage.value = '';

  if (!form.username.trim() || !form.nickname.trim() || !form.password.trim()) {
    errorMessage.value = '请完整填写注册信息。';
    return;
  }

  if (form.password !== form.confirmPassword) {
    errorMessage.value = '两次输入的密码需要保持一致。';
    return;
  }

  try {
    registerUser({
      username: form.username.trim(),
      nickname: form.nickname.trim(),
      password: form.password
    });
    successMessage.value = '注册成功，正在跳转登录页。';
    window.setTimeout(() => router.push({ name: 'login' }), 700);
  } catch (error) {
    errorMessage.value = error.message;
  }
}
</script>

<template>
  <div class="auth-layout register-layout">
    <section class="auth-panel auth-form-panel">
      <h2>注册</h2>
      <form class="auth-form" @submit.prevent="submit">
        <label>
          <span>用户名</span>
          <input v-model="form.username" type="text" placeholder="创建登录用户名" />
        </label>
        <label>
          <span>昵称</span>
          <input v-model="form.nickname" type="text" placeholder="设置展示昵称" />
        </label>
        <label>
          <span>密码</span>
          <input v-model="form.password" type="password" placeholder="设置登录密码" />
        </label>
        <label>
          <span>确认密码</span>
          <input v-model="form.confirmPassword" type="password" placeholder="再次输入密码" />
        </label>
        <p v-if="errorMessage" class="form-error">{{ errorMessage }}</p>
        <p v-if="successMessage" class="form-success">{{ successMessage }}</p>
        <button class="primary-button" type="submit">创建账号</button>
      </form>

      <p class="form-footer">
        已有账号？
        <button type="button" class="text-button" @click="router.push({ name: 'login' })">返回登录</button>
      </p>
    </section>

    <section class="auth-panel auth-copy light-copy">
      <p class="eyebrow">Culture Route</p>
      <h1>用一个站点串起诗词、文字与历史</h1>
      <p>
        注册后即可体验精选诗词、汉字释义、纪念日信息与历史上的今天，构成结构完整的前端课程项目。
      </p>
    </section>
  </div>
</template>
