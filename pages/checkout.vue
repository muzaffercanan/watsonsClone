<template>
  <div>
    <TopBar />
    <Header />
    <CategoryNav />
    <main>
      <CheckoutHeader title="Checkout" />
      
      <div class="checkout-container">
        <div class="container checkout-content">
          <div class="checkout-main">
            <CheckoutForm />
          </div>
          <CartSummary />
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

const { cart } = useCart()

// Debug: Checkout sayfasında cart durumunu kontrol et
onMounted(() => {
  console.log('💳 [Checkout] Page mounted')
  console.log('💳 [Checkout] Cart value:', cart.value)
  console.log('💳 [Checkout] Cart type:', typeof cart.value)
  console.log('💳 [Checkout] Is array:', Array.isArray(cart.value))
  console.log('💳 [Checkout] Cart length:', cart.value?.length)
  
  // Try to reload from localStorage if cart is empty
  if (process.client && (!cart.value || cart.value.length === 0)) {
    try {
      const saved = localStorage.getItem('watsons-cart')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (parsed && parsed.length > 0) {
          console.log('💳 [Checkout] Reloading cart from localStorage:', parsed)
          cart.value = parsed
        }
      }
    } catch (e) {
      console.error('💳 [Checkout] Error reloading cart:', e)
    }
  }
})

useHead({
  title: 'Checkout - Watsons Clone',
  meta: [
    { name: 'description', content: 'Complete your purchase at Watsons Clone' }
  ]
})
</script>

<style scoped>
.checkout-container {
  background-color: #f9f9f9;
  min-height: calc(100vh - 200px);
  padding: 30px 0;
}

.checkout-content {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 30px;
}

.checkout-main {
  background-color: #fff;
  border-radius: 8px;
  padding: 30px;
}

@media (max-width: 768px) {
  .checkout-content {
    grid-template-columns: 1fr;
  }

  .checkout-main {
    padding: 20px;
  }
}
</style>
