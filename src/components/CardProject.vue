<script setup>

defineProps({
    project : Object
})

</script>

<template>
  
    <div class="min-h-64 w-full flex flex-col md:flex-row bg-white rounded-3xl shadow-xl
    transition duration-200 hover:-translate-y-2
    dark:bg-bgDark-02">
        <div class="basis-1/2 p-3">
            <img :src="project.img" alt="" class="h-full w-full object-cover rounded-3xl ring-2 ring-secondary">
        </div>
        <div class="basis-1/2 p-3 md:p-5 flex flex-col gap-2 justify-between">
            <div class="flex-content-card">
                <h3 class="font-medium">Project Name :</h3>
                <p>{{ project.name }}</p>
            </div>
            <div>
                <h3 class="font-medium inline pr-1">Description :</h3>
                <span>{{ project.desc }}</span>
            </div>
            <div class="flex-content-card">
                <h3 class="font-medium">Tech Stack :</h3>
                <p v-for="tech in project.tech"
                class="p-1 border rounded-xl border-secondary">{{ tech }}</p>
            </div>
            <a :href="project.link" target="_blank" class="w-fit">
                <button class="p-2 bg-primary font-medium text-white rounded-2xl cursor-pointer
                transition duration-200 hover:scale-110">Go to Projects!</button>
            </a>
        </div>
    </div>

</template>

<style scoped></style>
