<template>
  <div>
    <h1>จัดการหมวดหมู่</h1>
    <div
      class="actions"
      style="
        display: flex;
        gap: 12px;
        align-items: center;
        margin-bottom: 10px;
        justify-content: center;
      "
    >
      <input
        v-model="search"
        @input="fetchCategories"
        placeholder="ค้นหาหมวดหมู่..."
      />
      <button
        @click="$router.push('/category/create')"
        style="background-color: green; color: white"
      >
        เพิ่มหมวดหมู่ใหม่
      </button>
    </div>

    <table border="1" cellpadding="5" cellspacing="0" width="100%">
      <thead>
        <tr>
          <th>ชื่อหมวดหมู่</th>
          <th>จัดการ</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="cat in categories" :key="cat._id">
          <td>{{ cat.name }}</td>
          <td>
            <button
              style="background-color: yellow; margin-right: 10px"
              @click="$router.push(`/category/edit/${cat._id}`)"
            >
              แก้ไข
            </button>
            <button
              style="background-color: red"
              @click="handleDelete(cat._id)"
            >
              ลบ
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <div class="pagination" style="margin-top: 20px; text-align: center">
      <button :disabled="page <= 1" @click="changePage(page - 1)">
        ก่อนหน้า
      </button>
      <span style="margin: 0 10px">หน้า {{ page }} / {{ totalPages }}</span>
      <button :disabled="page >= totalPages" @click="changePage(page + 1)">
        ถัดไป
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import CategoryService from "../services/categoryService";

const categories = ref([]);
const search = ref("");
const page = ref(1);
const totalPages = ref(1);

const fetchCategories = async () => {
  try {
    const res = await CategoryService.getAll({
      page: page.value,
      search: search.value,
      limit: 10,
    });

    categories.value = res.data.categories;
    totalPages.value = res.data.totalPages;
  } catch (err) {
    console.error(err);
  }
};

const changePage = (newPage) => {
  page.value = newPage;
  fetchCategories();
};

const handleDelete = async (id) => {
  if (confirm("ยืนยันการลบหมวดหมู่? (สินค้าในหมวดหมู่นี้อาจได้รับผลกระทบ)")) {
    await CategoryService.delete(id);
    fetchCategories();
  }
};

onMounted(fetchCategories);
</script>
