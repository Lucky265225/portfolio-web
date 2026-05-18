<script setup>

defineProps({
    activity : Object
})

</script>

<template>
  
    <div class="bg-white h-96 w-full rounded-3xl p-3 flex flex-col gap-3 shadow-xl
    transition duration-200 hover:-translate-y-2
    dark:bg-bgDark-02">
        <div class="h-2/3 w-full">
            <img :src="activity.img" alt=""
            class="h-full w-full object-cover rounded-2xl">
        </div>
        <div class="h-1/3 flex flex-col gap-1">
            <div class="flex-content-card">
                <h3 class="font-medium">Activity Name :</h3>
                <p>{{ activity.name }}</p>
            </div>
            <div>
                <h3 class="font-medium inline pr-1">Description :</h3>
                <span>{{ activity.desc }}</span>
            </div>
        </div>
    </div>


</template>

<style scoped></style>
