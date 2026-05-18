<script setup>
import { ref } from 'vue';

import codeIcon from '../assets/icons/code.png';
import frontIcon from '../assets/icons/layer.png';
import backIcon from '../assets/icons/setting.png';
import toolsIcon from '../assets/icons/support.png';

const skills = ref([
    {title:"Programming", dev:["Python","JavaScript","Java"],img: codeIcon},
    {title:"Frontend", dev:["Vue.js","React","Tailwind CSS","Bootstrap"],img: frontIcon},
    {title:"Backend", dev:["GitHub","VS Code"],img: backIcon},
    {title:"Tools", dev:["Node.js","Express.js","Java"],img: toolsIcon},
])

</script>

<template>
  
    <div class="min-h-screen bg-bgLight-02 px-4 md:px-10 pt-12 pb-12 flex flex-col gap-10
    dark:bg-bgDark-01 dark:text-white">
        <!-- short bio -->
        <div class="flex flex-col-reverse md:flex-row justify-start items-center gap-10">
            <div class="basis-1/2 flex flex-col gap-5">
                <h1 class="text-3xl font-bold">Hello! My name is Jackapong</h1>
                <p class="font-medium text-xl text-textGray-01">
                    I am a passionate web developer who enjoys creating modern and user-friendly websites and applications. I am currently studying Information Technology (IT) and continuously improving my programming and problem-solving skills.
                    I have experience working with technologies such as Vue.js, Tailwind CSS, JavaScript, and Node.js. I enjoy learning new technologies and building projects that help improve my development skills.
                    My goal is to become a full-stack developer and create impactful digital experiences in the future.
                </p>
                <button class="w-fit p-3 font-medium text-white bg-primary rounded-2xl 
                transition duration-300 hover:shadow-lg shadow-secondary hover:scale-110">
                    <router-link to="/projects">View Projects</router-link>
                </button>
            </div>
            <div class="basis-1/2">
                <img src="../assets/me-01.jpg" alt="" class="rounded-xl">
            </div>
        </div>
        <!-- skill -->
        <div class="flex flex-col gap-5">
            <h1 class="font-bold text-3xl">SKILLS</h1>
            <div class="grid gird-cols-1 md:grid-cols-2 gap-5">
                <div v-for="skill in skills" class="min-h-32 p-5 bg-white flex flex-col justify-around rounded-2xl shadow-md
                transition duration:200 hover:-translate-y-2
                dark:bg-bgDark-02">
                    <div class="flex gap-3 items-end">
                        <img :src="skill.img" alt="" class="size-6">
                        <h3 class="text-xl font-bold">{{ skill.title }}</h3>
                    </div>
                    <div class="flex flex-wrap gap-3">
                        <h5 v-for="dev in skill.dev" class="text-primary border border-secondary px-3 py-1 rounded-2xl 
                        transition duration-200 hover:bg-secondary hover:text-white
                        dark:text-white">{{ dev }}</h5>
                    </div>
                </div>
            </div>
        </div>
    </div>

</template>

<style scoped></style>
