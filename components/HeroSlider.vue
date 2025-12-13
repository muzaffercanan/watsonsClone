<script setup>
import { onMounted } from 'vue'
import bottle1 from '@/assets/bottle-1.png'
import bottle2 from '@/assets/bottle-2.png'
import bottle3 from '@/assets/bottle-3.png'
import leaves from '@/assets/floating-yellow-green-leaves.png'

const scrollToFeatured = () => {
  const el = document.querySelector('.featured-products')
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// defensive: if running in SSR ensure document exists
onMounted(() => {})
</script>

<template>
  <section class="hero-slider">
    <button class="slider-arrow slider-prev">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="m15 18-6-6 6-6"/>
      </svg>
    </button>
    
    <div class="slider-content">
      <div class="container slider-inner">
        <div class="slider-text">
          <span class="slider-subtitle">NATURALS BY WATSONS</span>
          <h1 class="slider-title">The new 2021 collection</h1>
          <p class="slider-desc">
            Known as "the miracle plant", Aloe Vera helps to nourish, moisturize and keep the 
            hair looking smooth. Let your hair be flexible and fresh.
          </p>
          <a href="#" class="shop-now-btn" @click.prevent="scrollToFeatured">SHOP NOW</a>
        </div>
        <div class="slider-image">
            <div class="visual-wrap" aria-hidden="true">
              <div class="circle circle-large"></div>
              <div class="circle circle-medium"></div>
              <img class="leaves" :src="leaves" alt="leaves" />
              <img class="bottle bottle-back" :src="bottle3" alt="bottle 3" />
              <img class="bottle bottle-mid" :src="bottle2" alt="bottle 2" />
              <img class="bottle bottle-front" :src="bottle1" alt="bottle 1" />
            </div>
        </div>
      </div>
    </div>
    
    <button class="slider-arrow slider-next">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="m9 18 6-6-6-6"/>
      </svg>
    </button>
    
    <div class="slider-dots">
      <span class="dot active"></span>
      <span class="dot"></span>
      <span class="dot"></span>
    </div>
  </section>
</template>

<style scoped>
.hero-slider {
  position: relative;
  background: #F2F0FF;
  min-height: 400px;
  display: flex;
  align-items: center;
}

.slider-content {
  flex: 1;
  padding: 40px 60px;
}

.slider-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
}

.slider-text {
  max-width: 700px;
}

.slider-subtitle {
  font-size: 12px;
  font-weight: 600;
  color: #8493A8;
  letter-spacing: 1px;
  margin-bottom: 10px;
  display: block;
}

.slider-title {
  font-size: clamp(32px, 5.5vw, 48px);
  font-weight: 700;
  color: #2A2A48;
  margin-bottom: 20px;
  line-height: 1.02;
  white-space: nowrap;
  display: inline-block;
}

.slider-desc {
  font-size: 14px;
  color: #555;
  line-height: 1.7;
  margin-bottom: 30px;
}

.shop-now-btn {
  display: inline-block;
  background-color: #FF27AD;
  color: #fff;
  padding: 14px 30px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.5px;
  transition: background-color 0.2s;
}

.shop-now-btn:hover {
  background-color: #d61a9a;
}

.slider-image {
  flex-shrink: 0;
  position: relative;
  width: 100%;
  max-width: 520px;
}

.visual-wrap {
  position: relative;
  width: 100%;
  height: min(420px, 46vw);
}

.visual-wrap img { display: block; max-width: 100%; }

.visual-wrap .leaves {
  position: absolute;
  left: -6%;
  top: -6%;
  width: 60%;
  transform: rotate(-6deg);
  opacity: 0.95;
  pointer-events: none;
  z-index: 6;
}

.visual-wrap .bottle {
  position: absolute;
  bottom: 6%;
  right: 6%;
  transition: transform 0.25s ease;
}

.visual-wrap .bottle-back { width: 25%; right: 6%; bottom: 6%; transform: translateX(6%) scale(0.94); z-index:3 }
.visual-wrap .bottle-mid  { width: 70%; right: 7%; bottom: 4%; transform: none; z-index:4 }
.visual-wrap .bottle-front{ width: 45%; right: 35%; bottom: 1%; transform: translateX(-4%) scale(1.02); z-index:5 }

/* background circles behind bottles (use aspect-ratio to ensure perfect circles) */
.visual-wrap .circle { position: absolute; border-radius: 50%; pointer-events: none; aspect-ratio: 1 / 1; }
.visual-wrap .circle-large {
  width: 62%;
  right: 2%;
  top: 6%;
  background: #CFEAF6;
  z-index: 1;
}
.visual-wrap .circle-medium {
  width: 44%;
  right: 18%;
  top: 24%;
  background: #DFF4FB;
  z-index: 2;
}


.slider-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  background: rgba(255,255,255,0.8);
  border: none;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  transition: all 0.2s;
  z-index: 10;
}

.slider-arrow:hover {
  background: #fff;
  color: #333;
}

.slider-prev {
  left: 20px;
}

.slider-next {
  right: 20px;
}

.slider-dots {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: rgba(255,255,255,0.5);
  cursor: pointer;
  transition: background-color 0.2s;
}

.dot.active {
  background-color: #fff;
}

@media (max-width: 992px) {
  .slider-title {
    font-size: 32px;
  }
  
  .slider-image img {
    max-width: 300px;
  }
}

@media (max-width: 768px) {
  .hero-slider {
    min-height: auto;
  }
  
  .slider-inner {
    flex-direction: column;
    text-align: center;
  }
  
  .slider-text {
    max-width: 100%;
  }
  
  .slider-title {
    font-size: 28px;
  }
  
  .slider-image {
    display: none;
  }
  
  .slider-arrow {
    display: none;
  }
  
  .slider-content {
    padding: 40px 20px;
  }
}
</style>
