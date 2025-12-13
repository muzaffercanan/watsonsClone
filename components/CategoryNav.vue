<template>
  <nav class="category-nav">
    <div class="container">
      <ul class="category-list">
        <li><a href="#">CAMPAIGNS</a></li>
        <li><a href="#">PERSONAL CARE</a></li>
        <li><a href="#">SKIN CARE</a></li>
        <li><a href="#">MAKE - UP</a></li>
        <li><a href="#">MOTHER & BABY</a></li>
        <li><a href="#">MEN CARE</a></li>
        <li><a href="#">HEALTHY LIFE</a></li>
        <li><a href="#">BRANDS</a></li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.category-nav {
  background-color: #fff;
  border-bottom: 1px solid #e0e0e0;
  padding: 15px 0;
}

.category-list {
  display: flex;
  justify-content: center;
  gap: 40px;
  flex-wrap: wrap;
}

.category-list li a {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  letter-spacing: 0.5px;
  transition: color 0.2s;
  white-space: nowrap;
}

.category-list li a:hover {
  color: #00A0A0;
}

@media (max-width: 992px) {
  .category-list {
    gap: 20px;
  }
}

@media (max-width: 768px) {
  .category-nav {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  
  .category-list {
    justify-content: flex-start;
    gap: 25px;
    padding: 0 15px;
    flex-wrap: nowrap;
  }
  
  .category-list li a {
    font-size: 12px;
  }
}
</style>
