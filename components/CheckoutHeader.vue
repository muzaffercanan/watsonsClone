<script setup>
defineProps({
  title: {
    type: String,
    default: 'Checkout'
  }
})
</script>

<template>
  <div class="checkout-header">
    <div class="container">
      <div class="breadcrumb">
        <a href="/">Homepage</a>
        <span class="separator">></span>
        <a href="/shopping-cart">Shopping Cart</a>
        <span class="separator">></span>
        <span class="active">{{ title }}</span>
      </div>
      <h1>{{ title }}</h1>
    </div>
  </div>
</template>

<style scoped>
.checkout-header {
  background-color: rgba(236, 236, 236, 0.3);
  border-bottom: 1px solid #e0e0e0;
  padding: 20px 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.breadcrumb {
  font-size: 14px;
  color: #999;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.breadcrumb a {
  color: #999;
  text-decoration: none;
  transition: color 0.2s;
}

.breadcrumb a:hover {
  color: #666;
}

.breadcrumb .separator {
  color: #999;
}

.breadcrumb .active {
  color: #00A0A0;
  font-weight: 500;
}

h1 {
  font-size: 28px;
  color: #333;
  font-weight: 600;
  margin: 0;
}
</style>
