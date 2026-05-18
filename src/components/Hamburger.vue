<script setup>

defineProps({
    hamburgerOpen : Boolean
})

const emit = defineEmits(['close'])


</script>

<template>
    
    <Transition
    enter-active-class="duration-300 ease-out"
    enter-from-class="translate-x-full"
    enter-to-class="translate-x-0"
    leave-active-class="duration-300 ease-in"
    leave-from-class="translate-x-0"
    leave-to-class="translate-x-full">
        <div class="fixed top-0 right-0 h-screen w-1/2 z-50 bg-black p-5 rounded-l-2xl"
        v-if="hamburgerOpen">
            <div class="flex justify-between">
                <div class="flex flex-col gap-10 text-textGray-01 font-medium"
                @click="emit('close')">
                    <router-link to="/" >Home</router-link>
                    <router-link to="/about" >About</router-link> <!-- about + skill -->
                    <router-link to="/projects" >Projects</router-link>
                    <router-link to="/activities" >Activities</router-link>
                    <router-link to="/contact" >Contact</router-link>
                </div>
                <div class="text-white text-xl"
                @click="emit('close')">
                    x
                </div>
            </div>
        </div>
    </Transition>

</template>

<style scoped></style>
