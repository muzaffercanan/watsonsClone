<script setup>
import { ref, computed, onMounted, watch } from 'vue'

const { cart, subtotal, shipping, total, updateQuantity } = useCart()

const discountCode = ref('')

// Computed cart for reactivity - ensure it's always reactive
const cartItems = computed(() => {
  const items = Array.isArray(cart.value) ? cart.value : []
  console.log('🛍️ [CartSummary] cartItems computed - items:', items)
  return items
})

// Debug: Cart durumunu izle
onMounted(() => {
  console.log('🛍️ [CartSummary] Component mounted')
  console.log('🛍️ [CartSummary] Cart value:', cart.value)
  console.log('🛍️ [CartSummary] Cart type:', typeof cart.value)
  console.log('🛍️ [CartSummary] Is array:', Array.isArray(cart.value))
  console.log('🛍️ [CartSummary] Cart length:', cart.value?.length)
})

// Watch cart changes
watch(cart, (newCart) => {
  console.log('🛍️ [CartSummary] Cart changed:', newCart)
  console.log('🛍️ [CartSummary] Cart length:', newCart?.length)
}, { deep: true, immediate: true })
</script>

<template>
  <aside class="cart-summary">
    <h3 class="summary-title">Shopping cart summary</h3>
    <div class="summary-content">
      <div class="cart-items">
        <div v-if="!cartItems || cartItems.length === 0" class="empty-cart">
          <p>Your cart is empty</p>
        </div>
        <div v-else v-for="item in cartItems" :key="item.id" class="cart-item">
          <img :src="item.image" :alt="item.name" class="item-image" />
          <div class="item-details">
            <h4>{{ item.name }}</h4>
            <div class="item-footer">
              <span class="price">{{ item.price.toFixed(2) }} TL</span>
              <div class="quantity-control">
                <button @click="updateQuantity(item.id, item.quantity - 1)">−</button>
                <span>{{ item.quantity }}</span>
                <button @click="updateQuantity(item.id, item.quantity + 1)">+</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Discount Code -->
      <div class="discount-section">
        <input 
          v-model="discountCode"
          type="text" 
          placeholder="Discount code"
          class="discount-input"
        />
      </div>

      <!-- Totals -->
      <div class="totals">
        <div class="total-row">
          <span>Subtotal</span>
          <span>{{ subtotal.toFixed(2) }} TL</span>
        </div>
        <div class="total-row">
          <span>Shipping</span>
          <span>{{ (shipping || 0).toFixed(2) }} TL</span>
        </div>
        <div class="total-row total-final">
          <span>Total</span>
          <span>{{ total.toFixed(2) }} TL</span>
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.cart-summary {
  height: fit-content;
  position: sticky;
  top: 20px;
}

.summary-title {
  font-size: 16px;
  color: #333;
  font-weight: 600;
  margin: 0 0 20px 0;
  padding-bottom: 15px;
  border-bottom: 1px solid #e0e0e0;
}

.summary-content {
  background-color: #fff;
  border-radius: 8px;
  padding: 20px;
}

.cart-items {
  margin-bottom: 20px;
}

.empty-cart {
  text-align: center;
  padding: 40px 20px;
  color: #999;
}

.empty-cart p {
  margin: 0;
  font-size: 14px;
}

.cart-item {
  display: flex;
  gap: 12px;
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid #f0f0f0;
}

.cart-item:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.item-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
  background-color: #f5f5f5;
}

.item-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.item-details h4 {
  font-size: 12px;
  color: #333;
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.item-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price {
  font-size: 13px;
  font-weight: 600;
  color: #333;
}

.quantity-control {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 2px 6px;
}

.quantity-control button {
  background: none;
  border: none;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  padding: 2px 4px;
}

.discount-section {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e0e0e0;
}

.discount-input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 13px;
}

.totals {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.total-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #666;
}

.total-row.total-final {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  padding-top: 10px;
  border-top: 1px solid #e0e0e0;
}

@media (max-width: 768px) {
  .cart-summary {
    position: static;
  }
}
</style>
