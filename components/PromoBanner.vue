<template>
  <section class="promo-banner">
    <div class="container promo-inner">
      <div class="promo-products">
        <img src="@/assets/pngwing.png" alt="Nivea Products" class="promo-img" />
      </div>
      
      <div class="promo-content">
        <p class="promo-subtitle">EN SEVDİĞİNİZ ÜRÜNLER</p>
        <p class="promo-highlight">TEK TIKLA KAPINIZDA!</p>
        <div class="promo-discount">
          <span class="discount-number">60 %</span>
          <span class="discount-text">DISCOUNT</span>
        </div>
        <a href="#" class="promo-btn">SHOP NOW</a>
      </div>
      
      <div class="promo-right">
        <div class="promo-brand">
          <img src="@/assets/nivea.png" alt="NIVEA" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.promo-banner {
  background: #b5e8e8;
  padding: 40px 0;
}

/* Tüm blokları sayfanın ortasında topla */
.promo-inner {
  max-width: 1180px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
}

.promo-products {
  flex-shrink: 0;
  margin-right: -100px;         
}
.promo-img {
  display: block;
  width: 520px;               
  height: auto;
}

.promo-content {
  position: relative;
  z-index: 1;                   
  background: #ffffff;
  border-radius: 40px 0 40px 0; 
  padding: 32px 48px;
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.12);
  flex: 0 0 380px;
  text-align: left;
}

.promo-subtitle {
  font-size: 13px;
  letter-spacing: 0.08em;
  color: #333;
  margin-bottom: 4px;
}

.promo-highlight {
  font-size: 18px;
  font-weight: 700;
  color: #001b64;
  margin-bottom: 20px;
}

.promo-discount {
  margin-bottom: 22px;
}

.discount-number {
  font-size: 52px;
  font-weight: 800;
  color: #001b64;
  line-height: 1;
  display: block;
}

.discount-text {
  font-size: 26px;
  font-weight: 800;
  color: #001b64;
  line-height: 1.2;
}

.promo-btn {
  display: inline-block;
  background-color: #00aa9b;
  color: #fff;
  padding: 12px 32px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.promo-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.18);
}

/* SAĞ GÖRSEL – W kartın ÜSTÜNDE ve içine girsin */
.promo-right {
  flex-shrink: 0;
  position: relative;
  z-index: 2;                  /* kartın önüne gelsin */
  margin-left: -70px;          /* kartın içine sokuyoruz */
}

.promo-right-img {
  display: block;
  width: 380px;
  height: auto;
}

/* RESPONSIVE */
@media (max-width: 992px) {
  .promo-inner {
    flex-wrap: wrap;
    justify-content: center;
    gap: 24px;
  }

  .promo-products {
    margin-right: 0;
  }

  .promo-right {
    margin-left: 0;            /* küçük ekranda overlap iptal */
  }

  .promo-content {
    flex: 0 1 100%;
    max-width: 420px;
  }
}

@media (max-width: 576px) {
  .promo-banner {
    padding: 24px 0;
  }

  .promo-img {
    width: 220px;
  }

  .promo-right-img {
    width: 300px;
  }

  .promo-content {
    padding: 24px 24px 28px;
  }

  .discount-number {
    font-size: 40px;
  }

  .discount-text {
    font-size: 20px;
  }
}
</style>

