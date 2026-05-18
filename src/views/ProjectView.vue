<script setup>
import CardProject from '@/components/CardProject.vue';

import fylo from '@/assets/project/fylo.png'
import LearnSpace from '@/assets/project/LearnSpace.png'


import { ref } from 'vue';

const projects = ref([
    {name:"Fylo",desc:"A website created to practice responsive design and dark mode implementation.",tech:["Vue.js","Tailwind"],link:"https://fylo-lucky.netlify.app/",img: fylo},
    {name:"LearnSpace",desc:"A website created to practice implementing modals and toast notifications.",tech:["Vue.js","Tailwind"],link:"https://learnspace-lucky.netlify.app/",img: LearnSpace}
])

</script>

<template>
  
    <div class="min-h-screen bg-bgLight-02 px-4 md:px-10 py-12
    dark:bg-bgDark-01 dark:text-white">

        <div>
            <h1 class="mb-5 text-3xl font-bold">Projects</h1>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                <CardProject v-for="project in projects"
                :project="project"/>
            </div>
        </div>
    </div>

</template>

<style scoped></style>
