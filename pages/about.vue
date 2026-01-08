<template>
  <div>
    <h2>About Page</h2>
    <p>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad delectus
      laborum molestias temporibus explicabo incidunt mollitia impedit nemo vero
      ratione.
    </p>
    <!-- <h2>FrankFurter all data here</h2>
    <div>{{ data?.frankfurter }}</div>

    <h2>Weather all data here</h2>
    <div>{{ data?.weather }}</div> -->
    <div>{{ data }}</div>
  </div>
</template>

<script setup>
const { data } = await useFetch("/api/currency/AUD");
</script>

<style scoped>
h2 {
  margin-bottom: 20px;
  font-size: 36px;
}
p {
  margin: 20px 0;
  font-size: 30px;
}
</style>
