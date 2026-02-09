<template>
  <NavBar @open-search="openSearch" />
  <SearchBar :open="isSearchOpen"  @close="closeSearch"/>
  <RouterView  />
  <Footer />
</template>

<script>
import NavBar from "./components/NavBar.vue";
import SearchBar from "./components/SearchBar.vue";
import { RouterView } from "vue-router";
import Footer from "./components/Footer.vue";
export default {
  name: "App",
  components: {
    NavBar,
    SearchBar,
    RouterView,
    Footer,
  },
  data() {
    return {
      isSearchOpen: false,
    };
  },

  methods: {
    openSearch() {
      this.isSearchOpen = true;
    },
    closeSearch() {
      this.isSearchOpen = false;
    },
  },
};
</script>


