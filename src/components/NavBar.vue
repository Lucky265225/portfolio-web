<script setup>
import { ref } from 'vue';
import Hamburger from './Hamburger.vue';

const hamburgerOpen = ref(false)
const darkMode = ref(false)

const toggleDarkMode = () => {
  darkMode.value = !darkMode.value

  document.documentElement.classList.toggle(
    'dark',
    darkMode.value
  )
}

</script>


<template>

    <header class="px-10 py-5 bg-white/90 sticky top-0 w-auto z-50
    dark:bg-black/90 dark:text-white">
        <nav class="flex justify-between items-center">
            <!-- logo -->
            <div>
                <div>
                    <h1 class="text-2xl font-primary">PORTFOLIO</h1>
                </div>
            </div>
            <!-- navigation -->
            <div class="hidden md:block">
                <div class="flex gap-10 text-textGray-01 font-medium">
                    <router-link to="/" class="hover:text-primary">Home</router-link>
                    <router-link to="/about" class="hover:text-primary">About</router-link> <!-- about + skill -->
                    <router-link to="/projects" class="hover:text-primary">Projects</router-link>
                    <router-link to="/activities" class="hover:text-primary">Activities</router-link>
                    <router-link to="/contact" class="hover:text-primary">Contact</router-link>
                </div>
            </div>
            <!-- Name -->
            <div class="flex items-center gap-5">
                <!-- darkmode -->
                <div>
                    <div class="p-2 ring-2 ring-black rounded-2xl cursor-pointer select-none"
                    v-if="!darkMode"
                    @click="toggleDarkMode">
                        <img src="../assets/icons/moon.png" alt="" class="size-6">
                    </div>
                    <!-- lightmode -->
                    <div class="p-2 ring-2 ring-black rounded-2xl cursor-pointer select-none
                    dark:ring-white dark:bg-white"
                    v-if="darkMode"
                    @click="toggleDarkMode">
                        <img src="../assets/icons/sun.png" alt="" class="size-6">
                    </div>
                </div>
                <!-- hamburger -->
                <div class="block md:hidden"
                @click="hamburgerOpen = !hamburgerOpen">
                    <img src="../assets/icons/hamburger.svg" alt=""
                    class="h-8 cursor-pointer select-none"
                    :class="!darkMode ? 'invert' : ''">
                </div>
            </div>
        </nav>

        <Hamburger
        :hamburgerOpen="hamburgerOpen"
        @close="hamburgerOpen = false"/>

    </header>
        

</template>

<style scoped></style>