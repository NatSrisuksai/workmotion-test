<template>
  <div>
    <h1>จัดการสินค้า</h1>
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
        @input="fetchProducts"
        placeholder="ค้นหาสินค้า..."
      />
      <button
        @click="$router.push('/product/create')"
        style="background-color: green; color: white"
      >
        เพิ่มสินค้าใหม่
      </button>
    </div>

    <table border="1" cellpadding="5" cellspacing="0" width="100%">
      <thead>
        <tr>
          <th>ชื่อสินค้า</th>
          <th>ราคา</th>
          <th>หมวดหมู่</th>
          <th>จัดการ</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="product in products" :key="product._id">
          <td>{{ product.name }}</td>
          <td>{{ product.price }}</td>
          <td>{{ product.categoryId?.name || "ไม่ระบุ" }}</td>
          <td>
            <button
              style="background-color: yellow; margin-right: 10px"
              @click="$router.push(`/product/edit/${product._id}`)"
            >
              แก้ไข
            </button>
            <button
              style="background-color: red"
              @click="handleDelete(product._id)"
            >
              ลบ
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <div class="pagination">
      <button :disabled="page <= 1" @click="changePage(page - 1)">
        ก่อนหน้า
      </button>
      <span>หน้า {{ page }} / {{ totalPages }}</span>
      <button :disabled="page >= totalPages" @click="changePage(page + 1)">
        ถัดไป
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import ProductService from "../services/productService";

const products = ref([]);
const search = ref("");
const page = ref(1);
const totalPages = ref(1);

const fetchProducts = async () => {
  try {
    const res = await ProductService.getAll({
      page: page.value,
      search: search.value,
      limit: 10,
    });
    products.value = res.data.products;
    totalPages.value = res.data.totalPages;
  } catch (err) {
    console.error(err);
  }
};

const changePage = (newPage) => {
  page.value = newPage;
  fetchProducts();
};

const handleDelete = async (id) => {
  if (confirm("ยืนยันการลบสินค้า?")) {
    await ProductService.delete(id);
    fetchProducts();
  }
};

onMounted(fetchProducts);
</script>
