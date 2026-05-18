<script setup>
import CardActivity from '@/components/CardActivity.vue';

import music3k from '@/assets/activity/music3k.jpg'
import tueWel19 from '@/assets/activity/tueWel19.jpg'
import ais from '@/assets/activity/ais.jpg'
import tueAd18 from '@/assets/activity/tueAd18.jpg'
import tuePan19 from '@/assets/activity/tuePan19.jpg'

import { ref } from 'vue';


const activities = ref([
    {name:"Music 3K", desc:"I participated in the 3K University Music Competition as a trumpet player.", img:music3k},
    {name:"Tue Welcome 19th", desc:"A camp that provides academic foundation courses for first-year students.", img:tueWel19},
    {name:"Waste to Wealth", desc:"A business model competition focused on creating value from waste.", img:ais},
    {name:"Tue Panrak 19th", desc:"A volunteer camp where we taught students at rural schools.", img:tuePan19},
    {name:"Tue Admission 18th", desc:"A tutoring camp that taught entrance exam subjects for high school students preparing for university admission.", img:tueAd18},
])



</script>

<template>
  
    <div class="min-h-screen bg-bgLight-02 px-4 md:px-10 py-12
    dark:text-white dark:bg-bgDark-01">
        <h1 class="mb-5 text-3xl font-bold">Activities</h1>
        <!-- container of Activities -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
            <CardActivity 
            v-for="activity in activities"
            :activity="activity"/>
        </div>
    </div>

</template>

<style scoped></style>
