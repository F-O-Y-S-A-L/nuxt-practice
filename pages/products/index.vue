<template>
  <div>
    <div class="grid grid-cols-4 gap-5">
      <div v-for="p in products" :key="p.id">
        <product-card :product="p"/>
      </div>
    </div>
  </div>
</template>

<script setup> 
definePageMeta({
  layout: "products",
});

// fetch the products
const { data: products } = await useFetch("https://fakestoreapi.com/products");

useHead({
  title: 'Nuxt Dojo | Merch',
  meta: [
    {name: 'description', content: 'Nuxt 3 Merch'}
  ]
})
</script>

<style lang="scss" scoped>
h2 {
  margin-bottom: 20px;
  font-size: 36px;
}
p {
  margin: 20px 0;
  font-size: 30px;
}
</style>
