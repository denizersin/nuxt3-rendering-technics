<template>
    <div>
        <p>{{ pageType }} page</p>
        <pre>Time after hydration: {{ new Date().getTime() }} </pre>
        <pre>Time in server rendered HTML: {{ data }}</pre>
        <pre>Is double: {{ isDouble }}</pre>
        <pre>Constant number: {{ constantNumber }}</pre>
        <NuxtLink to="/">Home</NuxtLink>    
    </div>
</template>
<script setup lang="ts">
const pageType = "SWR no ttl";
const { data } = await useFetch('/api/hello')
const { data: isDouble } = await useFetch('/api/is-double')
const { data: constantNumber } = await useFetch('/api/get-constant-number')
</script>