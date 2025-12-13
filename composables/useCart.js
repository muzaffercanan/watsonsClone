export const useCart = () => {
  // Initialize cart from localStorage if available, otherwise empty array
  const getInitialCart = () => {
    if (process.client) {
      try {
        const saved = localStorage.getItem('watsons-cart')
        if (saved) {
          const parsed = JSON.parse(saved)
          console.log('💾 [useCart] Loaded cart from localStorage:', parsed)
          return parsed
        }
      } catch (e) {
        console.error('💾 [useCart] Error loading cart from localStorage:', e)
      }
    }
    return []
  }
  
  const cart = useState('cart', getInitialCart)
  const shipping = useState('shipping', () => 10.50)
  
  // Watch cart changes and save to localStorage
  if (process.client) {
    watch(cart, (newCart) => {
      try {
        localStorage.setItem('watsons-cart', JSON.stringify(newCart))
        console.log('💾 [useCart] Cart saved to localStorage:', newCart)
      } catch (e) {
        console.error('💾 [useCart] Error saving cart to localStorage:', e)
      }
    }, { deep: true })
  }

  const addToCart = (product) => {
    console.log('🛒 [useCart] addToCart called with product:', product)
    console.log('🛒 [useCart] Current cart before add:', JSON.parse(JSON.stringify(cart.value)))
    
    const currentCart = [...cart.value]
    const existingItem = currentCart.find(item => item.id === product.id)
    
    if (existingItem) {
      existingItem.quantity++
      cart.value = currentCart
      console.log('🛒 [useCart] Updated existing item. New cart:', JSON.parse(JSON.stringify(cart.value)))
    } else {
      const newItem = {
        id: product.id,
        name: product.title,
        price: product.price,
        quantity: 1,
        image: product.thumbnail
      }
      cart.value = [...currentCart, newItem]
      console.log('🛒 [useCart] Added new item. New cart:', JSON.parse(JSON.stringify(cart.value)))
    }
    
    console.log('🛒 [useCart] Cart item count:', cart.value.reduce((sum, item) => sum + item.quantity, 0))
  }

  const removeFromCart = (productId) => {
    const index = cart.value.findIndex(item => item.id === productId)
    if (index > -1) {
      cart.value.splice(index, 1)
    }
  }

  const updateQuantity = (productId, quantity) => {
    const item = cart.value.find(item => item.id === productId)
    if (item) {
      if (quantity <= 0) {
        removeFromCart(productId)
      } else {
        item.quantity = quantity
      }
    }
  }

  const subtotal = computed(() => {
    return cart.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  })

  const computedShipping = computed(() => {
    // Sepet boşsa shipping 0
    return cart.value.length > 0 ? shipping.value : 0
  })

  const total = computed(() => {
    return subtotal.value + computedShipping.value
  })

  const cartItemCount = computed(() => {
    return cart.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  return {
    cart,
    shipping: computedShipping,
    addToCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    total,
    cartItemCount
  }
}

