<template>
  <div class="customers-accountForm">
    <!-- TAB -->
    <div class="tab-form-account">
        <h4 :class="{ active: mode === 'register' }">
            <a @click="switchMode('register')">
            Đăng ký
            </a>
        </h4>

        <h4 :class="{ active: mode === 'login' }">
            <a @click="switchMode('login')">
            Đăng nhập
            </a>
        </h4>
    </div>

    <!-- REGISTER FORM -->
    <form
      v-if="mode === 'register'"
      id="customer-regist"
      class="account-form"
    >
      <div class="field field-lastname">
        <input type="text" placeholder="Họ" />
      </div>

      <div class="field field-firstname">
        <input type="text" placeholder="Tên" />
      </div>

      <div class="field field-gender">
        <label>
          <input type="radio" name="gender" />
          <span>Nữ</span>
        </label>
        <label>
          <input type="radio" name="gender" />
          <span>Nam</span>
        </label>
      </div>

      <div class="field field-birthday">
        <input type="text" placeholder="mm/dd/yyyy" />
      </div>

      <div class="field field-email">
        <input type="email" placeholder="Email" />
      </div>

      <div class="field field-password">
        <input type="password" placeholder="Mật khẩu" />
      </div>

      <div class="custommer-account-action">
        <div class="action-bottom">
          Đăng ký
        </div>
        <div class="req_pass">
          Bạn đã có mật khẩu?
          <a href="/account/login" @click.prevent="mode = 'login'">
            Đăng nhập ngay
          </a>
        </div>
      </div>
    </form>

    <!-- LOGIN FORM -->
    <form
      v-else
      id="customer-login"
      class="account-form"
    >
      <div class="field email-login">
        <input type="email" placeholder="Vui lòng nhập email của bạn" />
      </div>

      <div class="field password-login">
        <input type="password" placeholder="Vui lòng nhập mật khẩu của bạn" />
      </div>

      <div class="custommer-account-action">
        <div class="action-bottom">
          Đăng nhập
        </div>
        <div class="req_pass">
          <p>
            Bạn chưa có tài khoản
            <a href="/account/register" @click.prevent="mode = 'register'">
              Đăng ký
            </a>
          </p>
          <p>
            Bạn quên mật khẩu?
            <a href="#" title="Quên mật khẩu">
              Quên mật khẩu?
            </a>
          </p>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const mode = ref("register");

// sync MODE từ URL
const syncModeFromRoute = () => {
  if (route.path === "/account/login") {
    mode.value = "login";
  } else {
    mode.value = "register";
  }
};

// lần đầu load
syncModeFromRoute();

// khi URL đổi
watch(() => route.path, syncModeFromRoute);

// đổi tab → đổi URL
const switchMode = (value) => {
  mode.value = value;
  router.push(
    value === "login"
      ? "/account/login"
      : "/account/register"
  );
};
</script>


<style scoped>
.customers-accountForm {
  width: 560px;
  margin: 60px auto;
  margin-top: 200px;
}

/* TAB */
.tab-form-account {
  width: 560px;
  height: 29px;
  display: flex;
  border-bottom: 1px solid #ddd;
  margin-bottom: 24px;
}

.tab-form-account h4 {
  flex: 1;
  text-align: center;
  font-size: 16px;
  font-weight: 500;
}

.tab-form-account h4 a {
  text-decoration: none;
  color: #999;
  cursor: pointer;
}

.tab-form-account h4.active a {
  color: #000;
  font-weight: 600;
}

/* FORM */
.account-form {
  width: 560px;
  height: 546px;
}

.field {
  width: 560px;
  height: 55px;
  margin-bottom: 14px;
}

.field input {
  width: 100%;
  height: 100%;
  border: none;
  background: #ededed;
  padding: 0 14px;
  font-style: italic;
}

/* GENDER */
.field-gender {
  display: flex;
  align-items: center;
  gap: 24px;
  height: 22.4px;
  margin-bottom: 20px;
}

.field-gender label {
  position: relative;
  padding-left: 28px;
  cursor: pointer;
}

.field-gender input {
  display: none;
}

.field-gender label::before {
  content: "";
  width: 18px;
  height: 18px;
  border: 1px solid #000;
  border-radius: 50%;
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
}

.field-gender input:checked + span::after {
  content: "";
  width: 8px;
  height: 8px;
  background: #000;
  border-radius: 50%;
  position: absolute;
  left: 5px;
  top: 50%;
  transform: translateY(-50%);
}

/* ACTION */
.custommer-account-action {
  width: 560px;
  height: 50px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.action-bottom {
  width: 124px;
  height: 50px;
  background: #000;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.req_pass {
  font-size: 14px;
}

.req_pass a {
  color: #ff0000;
  text-decoration: none;
  margin-left: 4px;
}
</style>
