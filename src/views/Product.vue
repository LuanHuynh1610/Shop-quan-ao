<template>
  <div class="page">
    <main class="content">
        <ProductDetail/>
    </main>
  </div>
</template>

<script setup>
import ProductDetail from "../components/ProductDetail.vue";
</script>
<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body,
#app {
  min-height: 100%;
  font-family: "Quicksand", system-ui, sans-serif;
  background: var(--bg);
  color: var(--text);
}

h1 a, h2 a, h3 a, h4 a, h5 a, h6 a {
    color: black;
    text-decoration: none;
}

/* Khối bao toàn site */
.page {
  display: flex;
  justify-content: center;
}

/* Nội dung chính */
.content {
  width: 100%;
  max-width: 1510px;   /* CỰC KỲ QUAN TRỌNG */
  padding-top: 100px;
}


</style>