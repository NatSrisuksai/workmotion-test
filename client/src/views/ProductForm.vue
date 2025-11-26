<template>
  <div>
    <h1>{{ isEdit ? "แก้ไขสินค้า" : "เพิ่มสินค้าใหม่" }}</h1>
    <form @submit.prevent="saveProduct">
      <div>
        <label>ชื่อสินค้า:</label>
        <input v-model="form.name" required />
      </div>
      <div>
        <label>ราคา:</label>
        <input type="number" v-model="form.price" required />
      </div>
      <div>
        <label>หมวดหมู่:</label>
        <select v-model="form.categoryId" required>
          <option value="" disabled>-- เลือกหมวดหมู่ --</option>
          <option v-for="cat in categories" :key="cat._id" :value="cat._id">
            {{ cat.name }}
          </option>
        </select>
      </div>
      <button type="submit">บันทึก</button>
      <button type="button" @click="$router.back()">ยกเลิก</button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import ProductService from "../services/productService";
import CategoryService from "../services/categoryService";

const route = useRoute();
const router = useRouter();
const isEdit = computed(() => !!route.params.id);

const form = ref({ name: "", price: "", categoryId: "" });
const categories = ref([]);

onMounted(async () => {
  // โหลดหมวดหมู่มาใส่ Dropdown
  const catRes = await CategoryService.getAll({ limit: 100 });
  categories.value = catRes.data.categories;

  if (isEdit.value) {
    const prodRes = await ProductService.getById(route.params.id);
    const { name, price, categoryId } = prodRes.data;
    form.value = {
      name,
      price,
      categoryId: typeof categoryId === "object" ? categoryId?._id : categoryId,
    };
  }
});

const saveProduct = async () => {
  try {
    if (isEdit.value) {
      await ProductService.update(route.params.id, form.value);
    } else {
      await ProductService.create(form.value);
    }
    router.push("/products");
  } catch (err) {
    alert("บันทึกไม่สำเร็จ: " + err.message);
  }
};
</script>
