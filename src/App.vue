<script setup>
import Footer from './components/Footer.vue';
import NavBar from './components/NavBar.vue'

</script>

<template>
  
  <div class="min-h-screen">

    <NavBar/>

    <router-view />

    <Footer/>

  </div>

</template>

<style scoped></style>
