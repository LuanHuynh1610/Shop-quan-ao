<template>
  <!-- OVERLAY -->
  <div
    class="overlay"
    v-if="open"
    @click="$emit('close')"
  ></div>

  <!-- SEARCH BAR -->
  <div
    class="sitenav-search"
    :class="{ active: open }"
  >
    <div class="sitenav-search-inner">

      <!-- LOGO -->
      <div class="wrap-logo">
        <img
          src="https://theme.hstatic.net/200000690725/1001078549/14/logo.png?v=1050"
          alt="Logo"
        />
      </div>

      <!-- SEARCH -->
      <div class="wrap-search">
        <form @submit.prevent>
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
          />
          <button type="submit" class="search-submit">
            <!-- SVG -->
            <svg version="1.1" class="svg-search" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 24 27" style="enable-background:new 0 0 24 27;" xml:space="preserve"><path d="M10,2C4.5,2,0,6.5,0,12s4.5,10,10,10s10-4.5,10-10S15.5,2,10,2z M10,19c-3.9,0-7-3.1-7-7s3.1-7,7-7s7,3.1,7,7S13.9,19,10,19z"></path><rect x="17" y="17" transform="matrix(0.7071 -0.7071 0.7071 0.7071 -9.2844 19.5856)" width="4" height="8"></rect></svg>
          </button>
        </form>
      </div>

      <!-- CLOSE -->
      <div
        class="btn-close-search"
        @click="$emit('close')"
      ></div>

    </div>
  </div>
</template>

<script>
export default {
  name: "SearchBar",
  props: {
    open: Boolean,
  },
};
</script>

<style scoped>
/* OVERLAY */
.overlay {
  position: fixed;
  inset: 0;
  background: #3e3e3e;
  opacity: 0.6;
  z-index: 998;
}

/* SEARCH BAR */
.sitenav-search {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 153px;
  background: #fff;
  z-index: 999;

  transform: translateY(-100%);
  transition: transform 0.4s ease;
}

.sitenav-search.active {
  transform: translateY(0);
}

/* INNER */
.sitenav-search-inner {
  position: relative;
  max-width: 1440px;
  height: 100%;
  margin: 0 auto;
  padding: 0 40px;
  z-index: 9999;
  display: flex;
  align-items: center;
  gap: 24px;
}

/* LOGO */
.wrap-logo {
  min-width: 150px;
  max-width: 220px;
}

.wrap-logo img {
  width: 100%;
}

/* SEARCH */
.wrap-search {
  width: 738px;
  height: 44px;
  margin-left: 150px;
  border: 1px solid #e7e7e7;
  font-size: 15px;
  font-weight: 500;
  border-radius: 2px;
}

.wrap-search form {
  display: flex;
  width: 100%;
  height: 100%;
}

.wrap-search input {
  flex: 1;
  padding: 0 16px;
  border: 0px;
  font-size: 15px;
  outline: none;
}

.search-submit {
  width: 50px;
  height: 44px;
  border: none;
 
  cursor: pointer;
}

.search-submit svg {
  stroke: #fff;
}

/* CLOSE */
.btn-close-search {
  position: absolute;
  right: 10px;

  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;

  background: transparent;
  transition: background 0.25s ease;
}

/* hover nền xám */
.btn-close-search:hover {
  background: #b9b9b9;
}

/* 2 gạch tạo dấu X */
.btn-close-search::before,
.btn-close-search::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;

  width: 18px;
  height: 2px;
  background: #000;

  transform-origin: center;
  transition: transform 0.35s ease;
}

/* trạng thái mặc định: X */
.btn-close-search::before {
  transform: translate(-50%, -50%) rotate(45deg);
}
.btn-close-search::after {
  transform: translate(-50%, -50%) rotate(-45deg);
}

/* hover → gập ngang thành dấu trừ */
.btn-close-search:hover::before {
  transform: translate(-50%, -50%) rotate(0deg);
}
.btn-close-search:hover::after {
  transform: translate(-50%, -50%) rotate(0deg);
}
.svg-search {
  width: 18px;
  height: 44px;
  opacity: 0.4;
}
</style>