<template>
  <div>
    <nav style="padding: 20px; background: #eee">
      <router-link to="/products" style="margin-right: 10px"
        >จัดการสินค้า</router-link
      >
      |
      <router-link to="/categories" style="margin-left: 10px"
        >จัดการหมวดหมู่</router-link
      >
    </nav>
    <router-view style="padding: 20px" />
  </div>
</template>
