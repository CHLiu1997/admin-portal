<script setup lang="ts">
import { User, Lock, ArrowRightBold } from '@element-plus/icons-vue'
</script>

<template>
  <div class="login-page">
    <div class="login-form">
      <div class="form-row">
        <label for="account">
          <el-icon :size="32"><User /></el-icon>
        </label>
        <input id="account" type="text" />
      </div>
      <div class="form-row">
        <label for="password">
          <el-icon :size="32"><Lock /></el-icon>
        </label>
        <input id="password" type="password" />
      </div>
    </div>

    <el-button class="login-btn">
      Login
      <el-icon class="login-btn__arrow"><ArrowRightBold /></el-icon>
    </el-button>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 60px;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-row {
  display: flex;
  align-items: center;
  gap: 20px;
  border-bottom: 1px solid #999;
}

.form-row:focus-within {
  border-bottom-color: var(--el-color-primary);
}

.form-row input {
  box-sizing: border-box;
  width: 240px;
  height: 40px;
  font-size: 20px;
  border: none;
  outline: none;
  background: transparent;
}

.login-btn {
  --el-button-bg-color: rgba(51, 51, 51, 0.75);
  --el-button-border-color: transparent;
  --el-button-text-color: #fff;
  --el-button-hover-bg-color: rgba(51, 51, 51, 0.9);
  --el-button-hover-border-color: transparent;
  --el-button-hover-text-color: #fff;
  --el-button-active-bg-color: rgba(51, 51, 51, 1);
  --el-button-active-border-color: transparent;

  position: relative;
  width: 300px;
  height: 40px;
  padding: 0;
  font-size: 18px;
  border-radius: 20px;
}

.login-btn__arrow {
  position: absolute;
  right: 16px;
}
</style>
