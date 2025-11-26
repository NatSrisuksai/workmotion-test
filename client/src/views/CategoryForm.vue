<template>
  <div>
    <h1>{{ isEdit ? "แก้ไขหมวดหมู่" : "เพิ่มหมวดหมู่" }}</h1>
    <form @submit.prevent="saveCategory">
      <div>
        <label>ชื่อหมวดหมู่:</label>
        <input v-model="form.name" required />
      </div>
      <button type="submit">บันทึก</button>
      <button type="button" @click="$router.back()">ยกเลิก</button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import CategoryService from "../services/categoryService";

const route = useRoute();
const router = useRouter();
const isEdit = computed(() => !!route.params.id);
const form = ref({ name: "" });

onMounted(async () => {
  if (isEdit.value) {
    const res = await CategoryService.getById(route.params.id);
    form.value = { name: res.data.name };
  }
});

const saveCategory = async () => {
  try {
    if (isEdit.value) {
      await CategoryService.update(route.params.id, form.value);
    } else {
      await CategoryService.create(form.value);
    }
    router.push("/categories");
  } catch (err) {
    alert("Error: " + err.message);
  }
};
</script>
