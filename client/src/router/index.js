import { createRouter, createWebHistory } from "vue-router";
import ProductList from "../views/ProductList.vue";
import ProductForm from "../views/ProductForm.vue";
import CategoryList from "../views/CategoryList.vue";
import CategoryForm from "../views/CategoryForm.vue";

const routes = [
  { path: "/", redirect: "/products" },

  { path: "/products", component: ProductList },
  { path: "/product/create", component: ProductForm },
  { path: "/product/edit/:id", component: ProductForm },

  { path: "/categories", component: CategoryList },
  { path: "/category/create", component: CategoryForm },
  { path: "/category/edit/:id", component: CategoryForm },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
