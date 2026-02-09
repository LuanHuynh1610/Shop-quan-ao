<template>
  <nav class="nav-wrapper" :class="{ hidden: isHidden }">
    <div class="nav-container">
      <div class="nav-bar">
        <!-- LEFT: Logo -->
        <div class="nav-left">
          <router-link to="/" class="logo-link">
            <img
              src="/src/assets/icons/logo.png"
              class="logo"
              alt="Logo"
            />
          </router-link>
        </div>

        <!-- CENTER: Menu -->
        <ul class="menu">
          <!-- 1 -->
          <li>
            <a href="#">Sản phẩm mới</a>
          </li>

          <!-- 2 -->
          <li class="has-submenu">
            <a href="#">Danh mục sale
              <svg class="arrow-icon" xmlns="http://www.w3.org/2000/svg" width="12" height="12" x="0" y="0" viewBox="0 0 128 128"><g><path d="m64 88c-1.023 0-2.047-.391-2.828-1.172l-40-40c-1.563-1.563-1.563-4.094 0-5.656s4.094-1.563 5.656 0l37.172 37.172 37.172-37.172c1.563-1.563 4.094-1.563 5.656 0s1.563 4.094 0 5.656l-40 40c-.781.781-1.805 1.172-2.828 1.172z"></path></g></svg>
            </a>
            <ul class="submenu">
              <li><a href="#">Sale up to 70%</a></li>
              <li><a href="#">Sale up to 50%</a></li>
              <li><a href="#">Sale up to 30%</a></li>
            </ul>
          </li>

          <!-- 3 -->
          <li class="has-submenu">
            <a href="#">Áo
              <svg class="arrow-icon" xmlns="http://www.w3.org/2000/svg" width="12" height="12" x="0" y="0" viewBox="0 0 128 128"><g><path d="m64 88c-1.023 0-2.047-.391-2.828-1.172l-40-40c-1.563-1.563-1.563-4.094 0-5.656s4.094-1.563 5.656 0l37.172 37.172 37.172-37.172c1.563-1.563 4.094-1.563 5.656 0s1.563 4.094 0 5.656l-40 40c-.781.781-1.805 1.172-2.828 1.172z"></path></g></svg></a>
            <ul class="submenu">
              <li><a href="#">Áo len</a></li>
              <li><a href="#">Áo nỉ</a></li>
              <li><a href="#">Áo thun</a></li>
              <li><a href="#">Áo sơ mi</a></li>
            </ul>
          </li>

          <!-- 4 -->
          <li class="has-submenu">
            <a href="#">Quần
              <svg class="arrow-icon" xmlns="http://www.w3.org/2000/svg" width="12" height="12" x="0" y="0" viewBox="0 0 128 128"><g><path d="m64 88c-1.023 0-2.047-.391-2.828-1.172l-40-40c-1.563-1.563-1.563-4.094 0-5.656s4.094-1.563 5.656 0l37.172 37.172 37.172-37.172c1.563-1.563 4.094-1.563 5.656 0s1.563 4.094 0 5.656l-40 40c-.781.781-1.805 1.172-2.828 1.172z"></path></g></svg>
            </a>
            <ul class="submenu">
              <li><a href="#">Quần len</a></li>
              <li><a href="#">Quần nỉ</a></li>
              <li><a href="#">Quần jean</a></li>
              <li><a href="#">Quần short</a></li>
            </ul>
          </li>

          <!-- 5 -->
          <li class="has-submenu">
            <a href="#">Phụ kiện
              <svg class="arrow-icon" xmlns="http://www.w3.org/2000/svg" width="12" height="12" x="0" y="0" viewBox="0 0 128 128"><g><path d="m64 88c-1.023 0-2.047-.391-2.828-1.172l-40-40c-1.563-1.563-1.563-4.094 0-5.656s4.094-1.563 5.656 0l37.172 37.172 37.172-37.172c1.563-1.563 4.094-1.563 5.656 0s1.563 4.094 0 5.656l-40 40c-.781.781-1.805 1.172-2.828 1.172z"></path></g></svg>
            </a>
            <ul class="submenu">
              <li><a href="#">Thắt lưng</a></li>
              <li><a href="#">Ví</a></li>
              <li><a href="#">Mũ</a></li>
              <li><a href="#">Túi</a></li>
            </ul>
          </li>

          <!-- 6 -->
          <li>
            <a href="#">Hệ thống cửa hàng</a>
          </li>
        </ul>


        <!-- RIGHT: Icons -->
        <div class="nav-right">
          <div class="icon-search icon" @click="openSearch">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22"><path d="M20.8438 19.3203C21.0781 19.5286 21.0781 19.75 20.8438 19.9844L19.9844 20.8438C19.75 21.0781 19.5286 21.0781 19.3203 20.8438L14.5938 16.1172C14.4896 16.013 14.4375 15.9089 14.4375 15.8047V15.2578C12.901 16.5859 11.1302 17.25 9.125 17.25C6.88542 17.25 4.97135 16.4557 3.38281 14.8672C1.79427 13.2786 1 11.3646 1 9.125C1 6.88542 1.79427 4.97135 3.38281 3.38281C4.97135 1.79427 6.88542 1 9.125 1C11.3646 1 13.2786 1.79427 14.8672 3.38281C16.4557 4.97135 17.25 6.88542 17.25 9.125C17.25 11.1302 16.5859 12.901 15.2578 14.4375H15.8047C15.9349 14.4375 16.0391 14.4896 16.1172 14.5938L20.8438 19.3203ZM4.71094 13.5391C5.9349 14.763 7.40625 15.375 9.125 15.375C10.8438 15.375 12.3151 14.763 13.5391 13.5391C14.763 12.3151 15.375 10.8438 15.375 9.125C15.375 7.40625 14.763 5.9349 13.5391 4.71094C12.3151 3.48698 10.8438 2.875 9.125 2.875C7.40625 2.875 5.9349 3.48698 4.71094 4.71094C3.48698 5.9349 2.875 7.40625 2.875 9.125C2.875 10.8438 3.48698 12.3151 4.71094 13.5391Z"></path></svg>
          </div>
          <div class="icon-account-wrapper" @click.stop="toggleAccount">
            <div class="icon-account icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22"><path d="M14.5156 12.875C15.9479 12.875 17.1719 13.3958 18.1875 14.4375C19.2292 15.4531 19.75 16.6771 19.75 18.1094V19.125C19.75 19.6458 19.5677 20.0885 19.2031 20.4531C18.8385 20.8177 18.3958 21 17.875 21H4.125C3.60417 21 3.16146 20.8177 2.79688 20.4531C2.43229 20.0885 2.25 19.6458 2.25 19.125V18.1094C2.25 16.6771 2.75781 15.4531 3.77344 14.4375C4.8151 13.3958 6.05208 12.875 7.48438 12.875C7.82292 12.875 8.31771 12.9792 8.96875 13.1875C9.64583 13.3958 10.3229 13.5 11 13.5C11.6771 13.5 12.3542 13.3958 13.0312 13.1875C13.7083 12.9792 14.2031 12.875 14.5156 12.875ZM17.875 19.125V18.1094C17.875 17.1979 17.5365 16.4167 16.8594 15.7656C16.2083 15.0885 15.4271 14.75 14.5156 14.75C14.4375 14.75 14.0208 14.8542 13.2656 15.0625C12.5365 15.2708 11.7812 15.375 11 15.375C10.2188 15.375 9.45052 15.2708 8.69531 15.0625C7.96615 14.8542 7.5625 14.75 7.48438 14.75C6.57292 14.75 5.77865 15.0885 5.10156 15.7656C4.45052 16.4167 4.125 17.1979 4.125 18.1094V19.125H17.875ZM14.9844 10.6094C13.8906 11.7031 12.5625 12.25 11 12.25C9.4375 12.25 8.10938 11.7031 7.01562 10.6094C5.92188 9.51562 5.375 8.1875 5.375 6.625C5.375 5.0625 5.92188 3.73438 7.01562 2.64062C8.10938 1.54688 9.4375 1 11 1C12.5625 1 13.8906 1.54688 14.9844 2.64062C16.0781 3.73438 16.625 5.0625 16.625 6.625C16.625 8.1875 16.0781 9.51562 14.9844 10.6094ZM13.6562 3.96875C12.9271 3.23958 12.0417 2.875 11 2.875C9.95833 2.875 9.07292 3.23958 8.34375 3.96875C7.61458 4.69792 7.25 5.58333 7.25 6.625C7.25 7.66667 7.61458 8.55208 8.34375 9.28125C9.07292 10.0104 9.95833 10.375 11 10.375C12.0417 10.375 12.9271 10.0104 13.6562 9.28125C14.3854 8.55208 14.75 7.66667 14.75 6.625C14.75 5.58333 14.3854 4.69792 13.6562 3.96875Z"></path></svg>
            </div>

            <!-- ACCOUNT DROPDOWN -->
            <div
              class="account-dropdown"
              :class="{ active: isAccountOpen }"
              @click.stop
            >

              <div class="login-title">
                <p class="txt-title">
                  {{ isLoggedIn ? "THÔNG TIN TÀI KHOẢN" : "Đăng nhập tài khoản" }}
                </p>
                <p v-if="!isLoggedIn" class="txt-subtitle">
                  Nhập email và mật khẩu của bạn:
                </p>
              </div>

              <div class="content-account">
                <template v-if="!isLoggedIn">
                  <form @submit.prevent="handleLogin">
                    <input
                      type="email"
                      placeholder="Email"
                      v-model="loginForm.email"
                    />
                    <input
                      type="password"
                      placeholder="Mật khẩu"
                      v-model="loginForm.password"
                    />
                    <button type="submit" class="login-btn">
                      <span>ĐĂNG NHẬP</span>
                    </button>
                  </form>
                
                  <div class="regist-forgot">
                    <p>
                      Khách hàng mới? 
                      <a class="link" href="/account/register">Tạo tài khoản</a>
                    </p>
                    <p>
                      Quên mật khẩu? 
                      <a class="link" href="/account/login">Khôi phục mật khẩu</a>
                    </p>
                  </div>
                </template>
                
                <!-- ĐÃ LOGIN -->
                <template v-else>
                  <ul class="account-menu">
                    <li class="user-name">{{ account.username }}</li>
                    <li class="menu-item">Tài khoản của tôi</li>
                    <li class="menu-item">Danh sách địa chỉ</li>
                    <li class="menu-item" @click="isLoggedIn = false">
                      Đăng xuất
                    </li>
                  </ul>
                </template>

              </div>

            </div>
          </div>

          <div class="icon-cart">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22"><path d="M15.95 6H19.7V17.875C19.7 18.7344 19.3875 19.4635 18.7625 20.0625C18.1635 20.6875 17.4344 21 16.575 21H5.325C4.46563 21 3.72344 20.6875 3.09844 20.0625C2.49948 19.4635 2.2 18.7344 2.2 17.875V6H5.95C5.95 4.61979 6.43177 3.44792 7.39531 2.48438C8.3849 1.49479 9.56979 1 10.95 1C12.3302 1 13.5021 1.49479 14.4656 2.48438C15.4552 3.44792 15.95 4.61979 15.95 6ZM13.1375 3.8125C12.5385 3.1875 11.8094 2.875 10.95 2.875C10.0906 2.875 9.34844 3.1875 8.72344 3.8125C8.12448 4.41146 7.825 5.14062 7.825 6H14.075C14.075 5.14062 13.7625 4.41146 13.1375 3.8125ZM17.825 17.875V7.875H15.95V9.4375C15.95 9.69792 15.8589 9.91927 15.6766 10.1016C15.4943 10.2839 15.2729 10.375 15.0125 10.375C14.7521 10.375 14.5307 10.2839 14.3484 10.1016C14.1661 9.91927 14.075 9.69792 14.075 9.4375V7.875H7.825V9.4375C7.825 9.69792 7.73385 9.91927 7.55156 10.1016C7.36927 10.2839 7.14792 10.375 6.8875 10.375C6.62708 10.375 6.40573 10.2839 6.22344 10.1016C6.04115 9.91927 5.95 9.69792 5.95 9.4375V7.875H4.075V17.875C4.075 18.2135 4.19219 18.5 4.42656 18.7344C4.68698 18.9948 4.98646 19.125 5.325 19.125H16.575C16.9135 19.125 17.2 18.9948 17.4344 18.7344C17.6948 18.5 17.825 18.2135 17.825 17.875Z"></path></svg>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>





<script>
export default {
  name: "NavBar",

  data() {
    return {
      lastScrollY: 0,
      isHidden: false,
      isAccountOpen: false,
      // auth
      isLoggedIn: false,
      loginForm: {
        email: "",
        password: "",
      },

      account: {
        email: "bill@gmail.com",
        password: "bill",
        username: "Huỳnh Luân",
      },
    };

  },

 

  methods: {
    handleScroll() {
      const currentScroll = window.scrollY;

      // Scroll xuống → ẩn
      if (currentScroll > this.lastScrollY && currentScroll > 80) {
        this.isHidden = true;
      } 
      // Scroll lên → hiện
      else {
        this.isHidden = false;
      }

      this.lastScrollY = currentScroll;
    },
    openSearch() {
      this.$emit("open-search");
    },
    toggleAccount() {
      this.isAccountOpen = !this.isAccountOpen;
    },
    closeAccount(e) {
      const dropdown = this.$el.querySelector(".account-dropdown");
      const icon = this.$el.querySelector(".icon-account-wrapper");

      if (
        dropdown &&
        !dropdown.contains(e.target) &&
        icon &&
        !icon.contains(e.target)
      ) {
        this.isAccountOpen = false;
      }
    },
    handleLogin() {
      const { email, password } = this.loginForm;

      if (
        email === this.account.email &&
        password === this.account.password
      ) {
        this.isLoggedIn = true;
      } else {
        alert("Sai email hoặc mật khẩu");
      }
    },
  },
  mounted() {
    this.lastScrollY = window.scrollY;
    window.addEventListener("scroll", this.handleScroll);
    window.addEventListener("click", this.closeAccount);
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.handleScroll);
    window.removeEventListener("click", this.closeAccount);
  },
};
</script>


<style>
/* FIXED WRAPPER */
.nav-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;

  background: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  z-index: 100;

  /* QUAN TRỌNG */
  transition: transform 0.35s ease;
}

/* KHI ẨN */
.nav-wrapper.hidden {
  transform: translateY(-100%);
}


/* INNER CONTAINER – QUAN TRỌNG */
.nav-container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 40px;
}

/* NAV BAR */
.nav-bar {
  height: 74px;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
}

/* LEFT */
.logo {
  width: 200px;
  height: 48px;
  cursor: pointer;
}

/* CENTER MENU */
.menu {
  list-style: none;
  display: flex;
  justify-content: center;
  gap: 24px;
  margin: 0;
  padding: 0;
}
li {
  list-style-type: none;
}
.menu > li {
  position: relative;
  cursor: pointer;
  font-size: 17px;
  
}

/* MENU LINK */
.menu > li > a {
  text-decoration: none;
  color: #000;
  padding: 8px 4px;
  display: inline-block;
  font-weight: 600;
  font-size: 15px;
  
}

/* HAS SUBMENU */
.has-submenu {
  position: relative;
}

/* SUBMENU */
.submenu {
  background: #fff;
  min-width: 230px;
  padding: 12px 0;

  position: absolute;
  top: 100%;
  left: 0;
  z-index: 99;

  pointer-events: none;
  visibility: hidden;
  opacity: 0;

  transform: translateY(-10px);
  transition:
    opacity 0.3s ease,
    transform 0.3s ease,
    visibility 0.3s;
}

/* SUBMENU ITEM */
.submenu li a {
  display: block;
  padding: 8px 16px;
  color: #000;
  text-decoration: none;
  white-space: nowrap;
}

.submenu li a:hover {
  background: #f5f5f5;
}

/* HOVER SHOW */
.has-submenu:hover .submenu {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateY(0);
}


/* RIGHT ICONS */
.nav-right {
  display: flex;
  gap: 16px;
}

.icon {
  width: 20px;
  height: 20px;
  cursor: pointer;
  opacity: 0.75;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.icon:hover {
  opacity: 1;
  transform: scale(1.15);
}

.arrow-icon {
  margin-left: 6px;
  vertical-align: middle;

  transform: rotate(0deg); 
  transform-origin: center;
  transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.has-submenu:hover .arrow-icon {
  transform: rotate(-180deg); 
}

.icon-account-wrapper {
  position: relative;
}
.account-dropdown {
  position: absolute;
  top: calc(100% + 22px);
  right: -55px;
  width: 310px;
  height: 300px;
  background: #fff;

  box-shadow: 0 8px 24px rgba(0,0,0,0.12);
  border-radius: 6px;

  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translateY(12px);

  transition:
    opacity 0.3s ease,
    transform 0.3s ease,
    visibility 0.3s;
}

.account-dropdown.active {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateY(0);
  color: #677279;
}
.login-title {
  width: 296px;
  height: 67px;
  margin: 0 auto;
  margin-bottom: 10px;
  padding: 12px 0;
  text-align: center;
  border-bottom: 1px solid #e7e7e7;
}

.txt-title {
  font-size: 18px;
  color: #000000;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin: 0;
  font-weight: 500;
}

.txt-subtitle {
  font-size: 14px;
  color: #666;
  margin: 5px 0 0;
    
}
.content-account {
  width: 296px;
  height: 200px;
  margin: 0 auto;
}

.content-account form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.content-account input {
  width: 296px;
  height: 42px;
  padding: 0 12px;
  border: 1px solid #ccc;
  font-size: 14px;
}

.content-account button {
  width: 296px;
  height: 42px;
  background: #d2d2d2;
  color: #fff;
  border: none;
  cursor: pointer;

}
.regist-forgot {
  margin-top: 12px;
}

.regist-forgot p {
  display: flex;
  font-size: 13px;
}

.regist-forgot .link {
  color: #ff0000;
  text-decoration: none;
}
.login-btn {
  position: relative;
  overflow: hidden;

  background: #d2d2d2;
  border: none;
  cursor: pointer;
}

.login-btn span {
  position: relative;
  z-index: 2;
  color: #d30000;
  font-size: 14px;
  font-weight: 500;
  transition: color 0.3s ease;
}

/* layer hiệu ứng */
.login-btn::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #ff0000;

  transform: translateX(-100%);
  transition: transform 0.3s ease;
  z-index: 1;
}

/* hover */
.login-btn:hover::before {
  transform: translateX(0);
}

.login-btn:hover span {
  color: #ffffff;
}
.account-menu {
  padding: 12px;
}

.account-menu li {
  padding: 8px 8px 8px 18px;
  position: relative;
  cursor: pointer;
  font-size: 14px;
}

.account-menu .user-name {
  font-weight: 600;
  font-size: 15px;
  color: #000;
  cursor: default;
  padding-left: 7px;

}

/* chỉ 3 item dưới */
.account-menu .menu-item::before {
  content: "";
  width: 4px;
  height: 4px;
  background: #677279;
  border-radius: 50%;

  position: absolute;
  left: 6px;
  top: 50%;
  transform: translateY(-50%);
  opacity: 1;
}

.account-menu .menu-item:hover {
  color: #ff0000;
}

.account-menu .menu-item:hover::before {
  opacity: 1;
}

</style>
