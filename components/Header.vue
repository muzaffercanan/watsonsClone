<script setup>
import logo from '@/assets/logo.svg'

const { cartItemCount } = useCart()
</script>

<template>
  <header class="header">
    <div class="container header-inner">
      <a href="/" class="logo">
        <img :src="logo" alt="Watsons Logo" class="logo-img" />
      </a>

      <div class="search-box">
        <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
        <input type="text" placeholder="Write the product or category you are looking for" />
      </div>

      <div class="header-right">
        <div class="user-section">
          <span class="user-greeting">
            Hello, <span class="user-name">Clara Clara</span>
          </span>

          <div class="user-avatar">
            <img src="@/assets/girl-profile-photo.jpg" alt="Profil Fotoğrafı">
          </div>

          <button class="user-dropdown">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c4c4d0" stroke-width="2">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          <span class="header-divider"></span>
        </div>

        <a href="/checkout" class="cart-btn">
          <img src="@/assets/basket-icon.svg" alt="Cart" class="cart-icon" />
          <span v-if="cartItemCount > 0" class="cart-badge">{{ cartItemCount }}</span>
        </a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  background-color: #fff;
  padding: 15px 0;
  border-bottom: 1px solid #e0e0e0;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
}

.search-box {
  flex: 1;
  max-width: 650px;
  position: relative;
}

.search-box input {
  width: 100%;
  padding: 12px 20px 12px 50px;
  border: 1px solid #e5e7eb;
  border-radius: 999px;
  background-color: #ffffff;
  font-size: 14px;
  color: #4b5563;
}

.search-box input::placeholder {
  color: #9ca3af;
}

.search-icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
}

/* SAĞ TARAF */

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-section {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-greeting {
  font-size: 14px;
  color: #9ca3af;           /* "Hello," gri */
}

.user-name {
  font-weight: 600;
  color: #202547;           /* İsim koyu lacivert */
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #e2f4ff;      
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-avatar img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.user-dropdown {
  border: none;
  background: transparent;
  padding: 0;
  display: flex;
  align-items: center;
  cursor: pointer;
}

.header-divider {
  width: 1px;
  height: 32px;
  background: #e5e7eb;      /* dikey çizgi */
  margin-left: 10px;
}

.cart-btn {
  position: relative;
  background: none;
  border: none;
  cursor: pointer;
}

/* sepet bildirimi */
.cart-badge {
  position: absolute;
  top: -6px;
  right: -8px;
  background-color: #ff4d4f;
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 768px) {
  .header-inner {
    flex-wrap: wrap;
    gap: 15px;
  }

  .search-box {
    order: 3;
    max-width: 100%;
    width: 100%;
  }

  .user-greeting {
    display: none;
  }
}
</style>
