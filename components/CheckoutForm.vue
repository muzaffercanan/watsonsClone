<script setup>
import { ref, computed, watch } from 'vue'
import dolar from '@/assets/dolar.png'

const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  city: '',
  district: '',
  address: '',
  cardHolderName: '',
  cardNumber: '',
  expiryDate: '',
  cvv: ''
})

const selectedCity = ref('')
const selectedDistrict = ref('')

const displayCardNumber = computed(() => {
  if (!formData.value.cardNumber) return ''
  return formData.value.cardNumber.replace(/(.{4})/g, '$1 ').trim()
})

const formatCardNumber = (e) => {
  let value = e.target.value.replace(/\s/g, '')
  if (value.length > 16) value = value.slice(0, 16)
  formData.value.cardNumber = value.replace(/(.{4})/g, '$1 ').trim()
}

const formatExpiryDate = (e) => {
  let value = e.target.value.replace(/\D/g, '') // Only digits
  // Limit to 4 digits
  if (value.length > 4) value = value.slice(0, 4)
  
  // Add "/" after 2 digits
  if (value.length >= 2) {
    value = value.slice(0, 2) + '/' + value.slice(2)
  }
  
  formData.value.expiryDate = value
}

const formatPhoneNumber = (e) => {
  let value = e.target.value.replace(/\D/g, '')
  // Limit to exactly 10 digits
  if (value.length > 10) value = value.slice(0, 10)
  formData.value.phoneNumber = value
}

const isFormValid = computed(() => {
  const phoneDigits = formData.value.phoneNumber ? formData.value.phoneNumber.replace(/\D/g, '') : ''
  const cardDigits = formData.value.cardNumber ? formData.value.cardNumber.replace(/\s/g, '') : ''
  
  return formData.value.firstName &&
         formData.value.lastName &&
         formData.value.email &&
         phoneDigits.length === 10 &&
         selectedCity.value &&
         selectedDistrict.value &&
         formData.value.address &&
         formData.value.cardHolderName &&
         cardDigits.length === 16 &&
         formData.value.expiryDate &&
         formData.value.expiryDate.length === 5 &&
         formData.value.expiryDate.replace(/\D/g, '').length === 4 &&
         formData.value.cvv &&
         formData.value.cvv.length === 3
})

const handleSubmit = () => {
  if (!isFormValid.value) return
  console.log('Order submitted:', formData.value)
  alert('Sipariş gönderildi!')
}

</script>

<template>
  <div class="checkout-form">
    <!-- Shipping Details Section -->
    <section class="form-section">
      <div class="section-header">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="2">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
          <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
          <line x1="12" y1="22.08" x2="12" y2="12"></line>
        </svg>
        <h2>Shipping details</h2>
      </div>

      <form @submit.prevent="handleSubmit" class="form-grid">
        <!-- First Name -->
        <div class="form-group">
          <label for="firstName">First Name *</label>
          <input 
            id="firstName" 
            v-model="formData.firstName"
            type="text" 
            required
          />
        </div>

        <!-- Last Name -->
        <div class="form-group">
          <label for="lastName">Last Name *</label>
          <input 
            id="lastName" 
            v-model="formData.lastName"
            type="text" 
            required
          />
        </div>

        <!-- Email Address -->
        <div class="form-group">
          <label for="email">Email Address *</label>
          <input 
            id="email" 
            v-model="formData.email"
            type="email" 
            required
          />
        </div>

        <!-- Phone Number -->
        <div class="form-group">
          <label for="phone">Phone Number *</label>
          <div class="phone-input-wrapper">
            <span class="phone-prefix">+90</span>
            <input 
              id="phone" 
              v-model="formData.phoneNumber"
              type="tel" 
              @input="formatPhoneNumber"
              placeholder="5535550055"
              maxlength="10"
              required
            />
          </div>
        </div>

        <!-- City -->
        <div class="form-group">
          <label for="city">City *</label>
          <select 
            id="city" 
            v-model="selectedCity"
            required
          >
            <option value="" disabled hidden>Please select</option>
            <option value="istanbul">Istanbul</option>
            <option value="ankara">Ankara</option>
            <option value="izmir">Izmir</option>
          </select>
        </div>

        <!-- District -->
        <div class="form-group">
          <label for="district">District *</label>
          <select 
            id="district" 
            v-model="selectedDistrict"
            required
          >
            <option value="" disabled hidden>Please select</option>
            <option value="besiktas">Besiktas</option>
            <option value="kadikoy">Kadikoy</option>
          </select>
        </div>

        <!-- Address -->
        <div class="form-group full-width">
          <label for="address">Address *</label>
          <textarea 
            id="address" 
            v-model="formData.address"
            rows="4"
            required
          ></textarea>
        </div>

        <p class="required-note">* Required fields</p>
      </form>
    </section>

    <!-- Payment Details Section -->
    <section class="payment-section">
      <h3 class="payment-title">
        <img class="payment-icon" :src="dolar" alt="dolar" />
        Payment details
      </h3>
      
      <div class="payment-layout">
        <!-- Left: Form Fields -->
        <div class="payment-form">
          <div class="form-group">
            <label for="cardHolder">Card Holder Name *</label>
            <input 
              id="cardHolder" 
              v-model="formData.cardHolderName"
              type="text" 
              required
            />
          </div>

          <div class="form-group">
            <label for="cardNumber">Card Number *</label>
            <input 
              id="cardNumber" 
              v-model="formData.cardNumber"
              type="text" 
              @input="formatCardNumber"
              maxlength="19"
              required
            />
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="expiryDate">Expiry Date *</label>
              <input 
                id="expiryDate" 
                v-model="formData.expiryDate"
                type="text" 
                @input="formatExpiryDate"
                placeholder="MM/YY"
                maxlength="5"
                required
              />
            </div>

            <div class="form-group">
              <label for="cvv">CVV *</label>
              <div class="cvv-input">
                <input 
                  id="cvv" 
                  v-model="formData.cvv"
                  type="text" 
                  maxlength="3"
                  required
                />
                <span class="info-icon" title="3-digit code on the back of your card">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 16v-4"></path>
                    <path d="M12 8h.01"></path>
                  </svg>
                </span>
              </div>
            </div>
          </div>

          <p class="required-note">* Required fields</p>
        </div>

        <!-- Right: Credit Card Visualization -->
        <div class="card-preview">
          <div class="card-front">
            <div class="card-chip">
              <svg width="40" height="30" viewBox="0 0 40 30" fill="none">
                <rect width="40" height="30" rx="4" fill="#FFD700"/>
                <rect x="4" y="4" width="32" height="22" rx="2" fill="#FFA500"/>
              </svg>
            </div>
            <div class="card-number-display">
              {{ displayCardNumber || '0000 0000 0000 0000' }}
            </div>
            <div class="card-footer">
              <div class="card-holder-display">
                <span class="label">Card Holder</span>
                <span class="value">{{ formData.cardHolderName || 'FULL NAME' }}</span>
              </div>
              <div class="card-expiry-display">
                {{ formData.expiryDate || 'MM / YY' }}
              </div>
            </div>
          </div>
          <div class="card-back">
            <div class="card-stripe"></div>
            <div class="card-cvv-display">
              <span class="label">CVV</span>
              <span class="value">{{ formData.cvv || 'XXX' }}</span>
            </div>
          </div>
        </div>
      </div>

            <div class="submit-btn-wrapper">
              <button 
                type="button" 
                @click="handleSubmit" 
                :class="['submit-btn', { 'disabled': !isFormValid }]"
                :disabled="!isFormValid"
              >PAY NOW</button>
            </div>
    </section>
  </div>
</template>

<style scoped>
.form-section {
  border-radius: 8px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 25px;
}

.section-header svg {
  flex-shrink: 0;
}

.section-header h2 {
  font-size: 18px;
  color: #333;
  font-weight: 600;
  margin: 0;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.form-group label {
  font-size: 13px;
  color: #666;
  margin-bottom: 8px;
  font-weight: 500;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  transition: border-color 0.2s;
  background-color: #fff;
  color: #333;
}

.form-group select {
  color: #999;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23999' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 35px;
}

.form-group select:not([value='']) {
  color: #333;
}

.form-group select option {
  color: #333;
  background-color: #fff;
}

.form-group select option[value=''] {
  color: #999;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #999;
}

.form-group textarea {
  resize: vertical;
}

.payment-section {
  margin-top: 40px;
  padding-top: 30px;
  border-top: 1px solid #e0e0e0;
}

.payment-title {
  font-size: 18px;
  color: #333;
  font-weight: 600;
  margin-bottom: 25px;
}

.payment-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.payment-title .payment-icon {
  width: 26px;
  height: 26px;
  object-fit: contain;
}

.payment-layout {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 40px;
  margin-bottom: 30px;
}

.payment-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  position: relative;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.cvv-input {
  position: relative;
}

.cvv-input input {
  width: 100%;
}

.info-icon {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
  cursor: help;
}

.required-note {
  grid-column: 1 / -1;
  font-size: 12px;
  color: #999;
  margin: 15px 0 0 0;
}

/* Phone Number Input */
.phone-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.phone-prefix {
  position: absolute;
  left: 12px;
  color: #666;
  font-size: 14px;
  font-weight: 500;
  z-index: 1;
  pointer-events: none;
}

.phone-input-wrapper input {
  padding-left: 50px;
  width: 100%;
}

/* Submit Button Wrapper */
.submit-btn-wrapper {
  display: flex;
  justify-content: flex-start;
  margin-top: 20px;
  width: 100%;
}

.submit-btn {
  padding: 14px 40px;
  background-color: #E10098;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  width: calc(50% - 10px);
  min-width: 200px;
}

.submit-btn:hover:not(.disabled) {
  background-color: #d10088;
}

.submit-btn.disabled {
  background-color: #FFB6D9;
  color: #fff;
  cursor: not-allowed;
  opacity: 1;
}

/* Credit Card Styles */
.card-preview {
  position: relative;
  height: 280px;
  perspective: 1000px;
}

.card-front,
.card-back {
  position: absolute;
  width: 100%;
  height: 180px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  color: white;
}

.card-back {
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
  transform: translateX(20px) translateY(80px) rotateY(5deg);
  z-index: 1;
}

.card-front {
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card-chip {
  align-self: flex-end;
}

.card-number-display {
  font-size: 18px;
  letter-spacing: 2px;
  font-weight: 500;
  margin: 20px 0;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.card-holder-display {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.card-holder-display .label {
  font-size: 10px;
  opacity: 0.8;
}

.card-holder-display .value {
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
}

.card-expiry-display {
  font-size: 14px;
  font-weight: 500;
}

.card-stripe {
  height: 40px;
  background: #1a1a1a;
  margin: 20px -20px;
}

.card-cvv-display {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  padding: 10px;
  background: rgba(255,255,255,0.2);
  border-radius: 4px;
}

.card-cvv-display .label {
  font-size: 12px;
}

.card-cvv-display .value {
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 2px;
}

@media (max-width: 992px) {
  .payment-layout {
    grid-template-columns: 1fr;
  }
  
  .card-preview {
    height: 200px;
  }
  
  .card-back {
    display: none;
  }
  
  .submit-btn-wrapper {
    justify-content: center;
  }
  
  .submit-btn {
    width: 100%;
    max-width: 400px;
  }
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .section-header svg {
    width: 20px;
    height: 20px;
  }
  
  .section-header h2 {
    font-size: 16px;
  }
  
  .submit-btn {
    width: 100%;
  }
}
</style>
