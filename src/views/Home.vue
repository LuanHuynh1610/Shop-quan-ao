<template>
  <div class="page">
    <!-- CONTENT -->
    <HomeSlider />

    <main class="content">
      <CategorySection />
      <CategorySectionSale />
    </main>
  </div>
</template>

<script setup>
import HomeSlider from "../components/HomeSlider.vue";
import CategorySection from "../components/CategorySection.vue";
import CategorySectionSale from "../components/CategorySectionSale.vue";

</script>
<style>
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
}

h1 a, h2 a, h3 a, h4 a, h5 a, h6 a {
    color: black;
    text-decoration: none;
    font-family: "Quicksand", sans-serif;
}

/* Khối bao toàn site */
.page {
  display: flex;
  flex-direction: column; 
  align-items: center;
}

/* Nội dung chính */
.content {
  width: 100%;
  max-width: 1510px;   /* CỰC KỲ QUAN TRỌNG */
  padding-top: 100px;
  margin: 0 auto;
}


</style>