<template>
  <div>
    <TopBar />
    <Header />
    <CategoryNav />
    <main>
      <HeroSlider />
      <FeaturedProducts />
      <Newsletter />
      <PromoBanner />
      <FeaturedCategories />
    </main>
    <Footer />
  </div>
</template>

<script setup>
useHead({
  title: 'Watsons Clone - E-commerce',
  meta: [
    { name: 'description', content: 'Discover amazing products at Watsons Clone' }
  ]
})
</script>
