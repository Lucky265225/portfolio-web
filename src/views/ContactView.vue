<script setup>
import { ref } from 'vue';

import emailIcon from '../assets/icons/email.png';
import callIcon from '../assets/icons/call.png';
import githubIcon from '../assets/icons/github-sign.png';
import igIcon from '../assets/icons/instagram.png';
import linkedinIcon from '../assets/icons/linkedin.png';


const contacts = ref([
    {title:"Email", des:"jackapong365@gmail.com", link:"",img:emailIcon},
    {title:"Tel.", des:"+66 94-849-8586", link:"",img:callIcon},
    {title:"Github", des:"Lucky265225", link:"https://github.com/Lucky265225",img:githubIcon},
    {title:"Instagram", des:"lucky._05_.", link:"https://www.instagram.com/lucky_.05._/",img:igIcon},
    {title:"LinkedIn", des:"JACKAPONG KARAPINVONG", link:"https://www.linkedin.com/in/jackapong-karapinvong-24434b3a9/",img:linkedinIcon}
])


</script>

<template>
  
    <div class="min-h-screen bg-bgLight-02 px-10 py-12
    dark:bg-bgDark-01 dark:text-white">
        <div class="flex flex-col gap-5">
            <h1 class="text-3xl font-bold">CONTACT</h1>
            <div class="flex flex-col md:flex-row gap-10">
                <div class="basis-1/2 flex flex-col gap-5">
                    <a :href="contact.link" :target="contact.link ? '_blank' : null"
                    v-for="contact in contacts">
                        <div class="w-full flex gap-2 p-3 bg-white rounded-2xl shadow-md text-lg
                        transition duration-200 hover:scale-105 hover:bg-secondary hover:text-white
                        dark:bg-bgDark-02">
                            <h2 class="font-bold">{{ contact.title }}</h2>
                            <p>:</p>
                            <p>{{ contact.des }}</p>
                        </div>
                    </a>
                </div>
                <div class="basis-1/2">
                    <img src="../assets/me-02.jpg" alt="" class="mx-auto w-[80%] h-128 object-cover rounded-2xl 
                    transistion duration-200 hover:rotate-20">
                </div>
            </div>
        </div>
    </div>

</template>

<style scoped></style>
