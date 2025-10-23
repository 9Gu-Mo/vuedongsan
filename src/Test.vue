<template>
  <div class="black-bg" v-if="modal == true">
    <div class="white-bg">
      <h4>{{ oneRoom[num].title }}</h4>
      <p>{{ oneRoom[num].content }}</p>
      <img :src="oneRoom[num].image" class="roomImg">
      <!-- <button type="button" class="btn_close" @click="close">모달 닫기</button> -->
      <input v-model="month" class="inp">
      <!-- <input @input="month = $event.target.value" class="inp"> -->
      <!-- <input type="checkbox" v-model="month"> -->
      <p> {{ month }} 개월 선택함 : {{ oneRoom[num].price * month }} 원</p>
      <button type="button" class="btn_close" @click="$emit('close')">모달 닫기</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Test',
  data() {
    return {
      month : 1,
      date : 123
    }
  },
  watch : {
    month(a) {
      if (isNaN(a) == true) {
        alert('문자는 작성할 수 없습니다.')
        this.month = 1;
      }
    },
  },
  props : {
    oneRoom : Array,
    num : Number,
    modal : Boolean,
    close: Boolean,
  }
}
</script>

<style>

</style>