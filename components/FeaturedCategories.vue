<script setup>
import personalCareImg1 from '@/assets/FeaturedCategories-card-1-photo.jpg'
import personalCareImg2 from '@/assets/FeaturedCategories-card-2-photo.jpg'
import personalCareImg3 from '@/assets/FeaturedCategories-card-3-photo.jpg'
import personalCareImg4 from '@/assets/FeaturedCategories-card-4-photo.jpg'
</script>

<template>
  <section class="featured-categories">
    <div class="container">
      <h2 class="section-title">Featured categories</h2>

      <div class="categories-grid">

        <div class="category-card">
          <div class="category-bg" :style="{ backgroundImage: `url(${personalCareImg1})` }"></div>
          <div class="category-content">
            <h3>Personal Care</h3>
            <p>Lorem ipsum dolor sit amet consectetetu elit aliquam</p>
            <a href="#" class="browse-btn">BROWSE</a>
          </div>
        </div>

        <div class="category-card">
          <div class="category-bg" :style="{ backgroundImage: `url(${personalCareImg2})` }"></div>
          <div class="category-content">
            <h3>Skin Care</h3>
            <p>Lorem ipsum dolor sit amet consectetetu elit aliquam</p>
            <a href="#" class="browse-btn">BROWSE</a>
          </div>
        </div>

        <div class="category-card">
          <div class="category-bg" :style="{ backgroundImage: `url(${personalCareImg3})` }"></div>
          <div class="category-content">
            <h3>Make - Up</h3>
            <p>Lorem ipsum dolor sit amet consectetetu elit aliquam</p>
            <a href="#" class="browse-btn">BROWSE</a>
          </div>
        </div>

        <div class="category-card">
          <div class="category-bg" :style="{ backgroundImage: `url(${personalCareImg4})` }"></div>
          <div class="category-content">
            <h3>Mother & Baby</h3>
            <p>Lorem ipsum dolor sit amet consectetetu elit aliquam</p>
            <a href="#" class="browse-btn">BROWSE</a>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>


<style scoped>
.featured-categories {
  padding: 60px 0;
}

.section-title {
  text-align: center;
  font-size: 28px;
  font-weight: 600;
  color: #00A0A0;
  margin-bottom: 40px;
}

/* --- GRID --- */
.categories-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 40px;
}

.category-card {
  position: relative;
  width: 100%;
  aspect-ratio: 1.3 / 1; 
  border-radius: 6px;
  overflow: hidden;
}

.category-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  filter: brightness(0.92);
}

.category-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  background: rgba(255,255,255,0.65);
  backdrop-filter: blur(6px);

  width: 65%;
  max-width: 300px;
  min-width: 200px;

  padding: clamp(18px, 4vw, 32px);
  border-radius: 6px;
  text-align: center;

  box-shadow: 0 6px 12px rgba(0,0,0,0.08);
}

.category-content h3 {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 10px;
}

.category-content p {
  font-size: 14px;
  color: #555;
  margin-bottom: 15px;
}

.browse-btn {
  display: inline-block;
  background-color: #00A0A0;
  color: white;
  padding: 10px 22px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  transition: 0.2s;
}

.browse-btn:hover {
  background-color: #008080;
}

@media (max-width: 900px) {
  .categories-grid {
    grid-template-columns: 1fr;
  }
  
  .category-card {
    aspect-ratio: 1.5 / 1;
  }

  
}

@media (max-width: 600px) {
  .category-card {
    aspect-ratio: 1.3 / 1;
  }
}
</style>
