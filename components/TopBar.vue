<template>
  <div class="topbar">
    <div class="container topbar-inner">
      <div class="topbar-left">
        <a href="#" class="topbar-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          Stores
        </a>
        <a href="#" class="topbar-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
          </svg>
          Catalog
        </a>
      </div>
      <div class="topbar-center">
        Watsons Beauty and Personal Care Awards Nominees!
      </div>
      <div class="topbar-right">
        <span>Call us:(+90) 850 123 45 67</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>
      </div>
    </div>
  </div>
</template>

<style scoped>
.topbar {
  background-color: #2c2c2c;
  font-size: 13px;
  color: #e0e0e0;
}

.topbar-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 40px;
}

.topbar-left {
  display: flex;
  gap: 20px;
}

.topbar-link {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #e0e0e0;
  transition: color 0.2s;
}

.topbar-link:hover {
  color: #fff;
}

.topbar-center {
  color: #999;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #e0e0e0;
}

@media (max-width: 768px) {
  .topbar-center {
    display: none;
  }
  
  .topbar-inner {
    justify-content: space-between;
  }
}
</style>
