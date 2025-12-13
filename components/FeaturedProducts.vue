<template>
  <section class="featured-products">
    <div class="container">
      <h2 class="section-title">Featured products</h2>
      
      <div class="products-grid">
        <div v-for="product in products" :key="product.id" class="product-card">
          <div class="product-card-inner">
            <!-- Front Side -->
            <div class="product-card-front">
              <div class="product-image">
                <img :src="product.thumbnail" :alt="product.title" />
              </div>
              <div class="product-info">
                <span class="product-price">{{ formatPrice(product.price) }} TL</span>
                <h3 class="product-title">{{ product.title }}</h3>
              </div>
            </div>
            <!-- Back Side -->
            <div class="product-card-back">
              <div class="product-image-back">
                <img :src="product.thumbnail" :alt="product.title" />
              </div>
              <div class="product-info-back">
                <span class="product-price-back">{{ formatPrice(product.price) }} TL</span>
                <h3 class="product-title-back">{{ product.title }}</h3>
                <button 
                  @click="handleAddToCart(product)" 
                  :class="['add-to-cart-btn', { 'added': addedProducts[product.id] }]"
                >
                  <span class="btn-text-add">Add to Cart</span>
                  <span class="btn-text-added">Added to Cart</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const { addToCart } = useCart()

const products = ref([])
const addedProducts = ref({})

const formatPrice = (price) => {
  return price.toFixed(2).replace('.', ',')
}

const handleAddToCart = (product) => {
  console.log('🛍️ [FeaturedProducts] handleAddToCart called for:', product.title)
  addToCart(product)
  addedProducts.value[product.id] = true
  
  // 2 saniye sonra tekrar "Add to Cart" göstermek için
  setTimeout(() => {
    addedProducts.value[product.id] = false
  }, 2000)
}

onMounted(async () => {
  try {
    const response = await fetch('https://dummyjson.com/products?limit=4')
    const data = await response.json()
    products.value = data.products
  } catch (error) {
    console.error('Error fetching products:', error)
  }
})
</script>

<style scoped>
.featured-products {
  padding: 60px 0;
  background-color: #fff;
}

.section-title {
  text-align: center;
  font-size: 28px;
  font-weight: 600;
  color: #00A0A0;
  margin-bottom: 40px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
}

.product-card {
  background: transparent;
  border-radius: 8px;
  overflow: visible;
  perspective: 1000px;
  min-height: 350px;
}

.product-card-inner {
  position: relative;
  width: 100%;
  min-height: 350px;
  transition: transform 0.6s;
  transform-style: preserve-3d;
  display: block;
}

.product-card:hover .product-card-inner {
  transform: rotateY(180deg);
}

.product-card-front,
.product-card-back {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  min-height: 350px;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.product-card-back {
  transform: rotateY(180deg);
  display: flex;
  flex-direction: column;
}

.product-image {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: #f9f9f9;
}

.product-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.product-image-back {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: #f9f9f9;
}

.product-image-back img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.product-info {
  padding: 20px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.product-info-back {
  padding: 20px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.product-price {
  font-size: 18px;
  font-weight: 700;
  color: #333;
  display: block;
  margin-bottom: 8px;
}

.product-price-back {
  font-size: 18px;
  font-weight: 700;
  color: #333;
  display: block;
  margin-bottom: 8px;
}

.product-title {
  font-size: 14px;
  font-weight: 400;
  color: #666;
  line-height: 1.4;
  flex: 1;
}

.product-title-back {
  font-size: 14px;
  font-weight: 400;
  color: #666;
  line-height: 1.4;
  margin-bottom: 12px;
}

.add-to-cart-btn {
  position: relative;
  padding: 12px 20px;
  background-color: #4CAF50;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  width: 100%;
  box-shadow: 0 2px 8px rgba(76, 175, 80, 0.3);
  overflow: hidden;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.add-to-cart-btn:hover:not(.added) {
  background-color: #45a049;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.4);
}

.add-to-cart-btn:active:not(.added) {
  transform: translateY(0);
}

.add-to-cart-btn.added {
  background-color: #2E7D32;
  box-shadow: 0 2px 8px rgba(46, 125, 50, 0.4);
}

.btn-text-add,
.btn-text-added {
  position: absolute;
  width: 100%;
  transition: transform 0.4s ease, opacity 0.4s ease;
  display: block;
}

.btn-text-add {
  transform: translateY(0);
  opacity: 1;
}

.btn-text-added {
  transform: translateY(20px);
  opacity: 0;
}

.add-to-cart-btn.added .btn-text-add {
  transform: translateY(-20px);
  opacity: 0;
}

.add-to-cart-btn.added .btn-text-added {
  transform: translateY(0);
  opacity: 1;
}

@media (max-width: 992px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 576px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
  
  .section-title {
    font-size: 24px;
  }
}
</style>
