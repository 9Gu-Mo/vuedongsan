<template>
  <div>
    <img :src="oneRoom.image" alt="" class="roomImg">
    <!-- @click="$emit('open')" -->
    <h4 @click="$emit('openModal', oneRoom.id)">{{ oneRoom.title }}</h4>
    <p style="color: red">{{ oneRoom.price }}</p>
    <p>{{ oneRoom.content }}</p>
  </div>
</template>

<script>
export default {
    name: 'Goods',
    props : {
        oneRoom : Object,
    }
}
</script>

<style>

</style>