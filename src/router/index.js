import { createRouter, createWebHistory } from "vue-router";

import Home from "../views/Home.vue";
import Product from "../views/Product.vue";
import ProductDetail from "../components/ProductDetail.vue";
import RegisterLogin from "../views/RegisterLogin.vue";

const routes = [
  {
    path: "/",
    component: Home,
  },
  // REGISTER
  {
    path: "/account/register",
    component: RegisterLogin,
  },
  // LOGIN
  {
    path: "/account/login",
    component: RegisterLogin,
  },
  {
    path: "/product/:slug",
    component: Product,
  },
  {
    path: "/collections/:category",
    name: "Collections",
    component: () => import("../views/Collections.vue"),
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

export default router;
