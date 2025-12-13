<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <h4>CORPORATE</h4>
          <ul>
            <li><a href="#">About us</a></li>
            <li><a href="#">Press</a></li>
            <li><a href="#">Human resources</a></li>
            <li><a href="#">News from us</a></li>
          </ul>
        </div>
        
        <div class="footer-col">
          <h4>SHOPPING</h4>
          <ul>
            <li><a href="#">Order and Payment</a></li>
            <li><a href="#">Cancellation and Refund</a></li>
            <li><a href="#">Delivery Conditions</a></li>
            <li><a href="#">Secure shopping</a></li>
          </ul>
        </div>
        
        <div class="footer-col">
          <h4>LEGAL</h4>
          <ul>
            <li><a href="#">Terms of Use</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Membership Agreement</a></li>
            <li><a href="#">Distance Selling Contract</a></li>
          </ul>
        </div>
        
        <div class="footer-col">
          <h4>HELP CENTER</h4>
          <ul>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Contact center</a></li>
          </ul>
        </div>
        
        <div class="footer-col contact-col">
          <h4>CONTACT US</h4>
          <ul>
            <li class="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>Saray Mah. Site Yolu Cad. Anel İş Merkezi, D.No:5/4, 34768 Ümraniye/İstanbul</span>
            </li>
            <li class="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <span>0850 755 9987</span>
            </li>
            <li class="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              <span>info@watsons.com.tr</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p class="copyright">© WATSONS 2021 ALL RIGHTS RESERVED | A MEMBER OF CK HUTCHISON HOLDINGS</p>
        <div class="social-links">
          <a href="https://www.facebook.com/" class="social-link facebook" target="_blank" rel="noopener noreferrer">
            <img :src="facebook" alt="Facebook" />
          </a>
          <a href="https://twitter.com/" class="social-link twitter" target="_blank" rel="noopener noreferrer">
            <img :src="twitter" alt="Twitter" />
          </a>
          <a href="https://www.instagram.com/" class="social-link instagram" target="_blank" rel="noopener noreferrer">
            <img :src="instagram" alt="Instagram" />
          </a>
          <a href="https://www.youtube.com/" class="social-link youtube" target="_blank" rel="noopener noreferrer">
            <img :src="youtube" alt="YouTube" />
          </a>
          <a href="https://www.pinterest.com/" class="social-link pinterest" target="_blank" rel="noopener noreferrer">
            <img :src="pinterest" alt="Pinterest" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import facebook from '~/assets/facebook.png'
import twitter from '~/assets/twitter.png'
import instagram from '~/assets/instagram.png'
import youtube from '~/assets/youtube.png'
import pinterest from '~/assets/pinterest.png'
</script>

<style scoped>
.footer {
  background-color: #fff;
  padding: 60px 0 30px;
  border-top: 1px solid #e0e0e0;
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 30px;
  margin-bottom: 40px;
}

.footer-col h4 {
  font-size: 13px;
  font-weight: 700;
  color: #333;
  margin-bottom: 20px;
  letter-spacing: 0.5px;
}

.footer-col ul li {
  margin-bottom: 12px;
}

.footer-col ul li a {
  font-size: 13px;
  color: #666;
  transition: color 0.2s;
}

.footer-col ul li a:hover {
  color: #00A0A0;
}

.contact-col {
  grid-column: span 1;
}

.contact-item {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.contact-item svg {
  flex-shrink: 0;
  margin-top: 2px;
  color: #666;
}

.contact-item span {
  font-size: 13px;
  color: #666;
  line-height: 1.5;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 30px;
  border-top: 1px solid #e0e0e0;
}

.copyright {
  font-size: 11px;
  color: #999;
}

.social-links {
  display: flex;
  gap: 10px;
}

.social-link {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s, opacity 0.2s;
  overflow: hidden;
}

.social-link:hover {
  transform: scale(1.1);
  opacity: 0.9;
}

.social-link img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

@media (max-width: 992px) {
  .footer-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .contact-col {
    grid-column: span 3;
  }
}

@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .contact-col {
    grid-column: span 2;
  }
  
  .footer-bottom {
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }
}

@media (max-width: 576px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }
  
  .contact-col {
    grid-column: span 1;
  }
}
</style>
