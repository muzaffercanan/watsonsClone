<template>
  <section class="newsletter">
    <div class="container newsletter-inner">
      <div class="newsletter-text">
        <h3>Sign up to our newsletter</h3>
        <p>Be the first to hear about the latest offers.</p>
      </div>
      <form class="newsletter-form" @submit.prevent>
        <input type="email" placeholder="Your email address" />
        <button type="submit">SUBSCRIBE</button>
      </form>
    </div>
  </section>
</template>

<style scoped>
.newsletter {
  background-color: #F2F0FF;
  padding: 40px 0;
}

.newsletter-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 40px;
}

.newsletter-text h3 {
  font-size: 20px;
  font-weight: 700;
  color: #333;
  margin-bottom: 5px;
}

.newsletter-text p {
  font-size: 14px;
  color: #666;
}

.newsletter-form {
  display: flex;
  gap: 10px;
  flex: 1;
  max-width: 550px;
}

.newsletter-form input {
  flex: 1;
  padding: 14px 20px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  background: #fff;
}

.newsletter-form input:focus {
  border-color: #00A0A0;
}

.newsletter-form input::placeholder {
  color: #999;
}

.newsletter-form button {
  background-color: #E10098;
  color: #fff;
  border: none;
  padding: 14px 30px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
  white-space: nowrap;
}

.newsletter-form button:hover {
  background-color: #c4007e;
}

@media (max-width: 768px) {
  .newsletter-inner {
    flex-direction: column;
    text-align: center;
  }
  
  .newsletter-form {
    width: 100%;
    max-width: 100%;
    flex-direction: column;
  }
  
  .newsletter-form button {
    width: 100%;
  }
}
</style>
