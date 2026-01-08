<template>
  <div>
    <header class="shadaw-sm bg-white">
      <nav class="container mx-auto p-4 flex justify-between">
        <nuxt-link to="/products" class="font-bold text-2xl">Nuxt dojo</nuxt-link>
      <ul class="flex gap-4">
        <li><nuxt-link to="/">Home</nuxt-link></li>
        <li><nuxt-link to="/about">About</nuxt-link></li>
        <li><nuxt-link to="/products" class="btn">Products</nuxt-link></li>
      </ul>
      </nav>
    </header>
    <!-- output the page content -->
    <div class="container mx-auto p-4">
      <slot />
    </div>
  </div>
</template>

<script setup></script>

<style lang="scss" scoped>
.router-link-exact-active {
  color: #12b488;
}
</style>
