<script setup>
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';

</script>
<template>
    <div class="app-layout">
    
        <AppHeader/>
        <main>
            <RouterView/>
        </main>
        <AppFooter/>
    </div>
</template>
<style scoped>
    main{
        padding-top: 8rem;
    }
</style>