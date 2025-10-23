<template>
  <!-- <vue-book-effects class="book-effects" :pages="['array', 'of', 'image', 'URLs']"></vue-book-effects> -->
  <!-- <router-view :oneRoom="oneRoom"></router-view> -->

  <!-- <div class="dim"></div>
  
  <div class="pop">
    
  </div> -->

  <!-- <div class="menu">
    <a v-for="(a, i) in menu" :key="i"> {{ a }}</a>
  </div> -->

  <!-- <div v-if="1 == 2">ww</div>
  <div v-else>cc</div> -->

  <transition name="fade">
    <Test @close="modal=false" :oneRoom="oneRoom" :num="num" :modal="modal"/>
  </transition>

  <div class="menu">
    <!-- menu 배열의 데이터 갯수만큼 for문 반복 -->
    <a href="#" v-for="(a, i) in menu" :key="i">{{ a }}</a>
  </div>
  
  <Discount v-bind="obj" v-if="showDiscount == true" />
  <!-- <Discount /> -->

  <!-- <button @click="ascendingSort">오름 차순 정렬</button> -->
  <!-- <button @click="descendingSort">내림 차순 정렬</button> -->
  <button @click="stringSort">문자열 정렬</button>
  <button @click="sortBack">되돌리기</button>

  <!-- <p v-html="htmlTxt" class="htmlTxt"></p> -->

  <!-- a: array내의 데이터 / i: 1씩 증가하는 정수 -->
  <!-- <div v-for="(a, i) in products" :key="i">
    <h4>{{ a }}</h4>
    <p>{{ pay[i] }}</p>
  </div> -->
  <!-- 
      click 이벤트 핸들러
      v-on:click=""
      @click=""
  -->

  <!-- @작명="" -->
  <!-- <Goods @openModal="modal = true; num = $event" :oneRoom="oneRoom[i]" v-for="(a, i) in oneRoom" :key="i"/>
  <Goods @open="open = true" :oneRoom="oneRoom[1]"/> -->

  <div v-for="(a, i) in oneRoom" :key="i">
    <img :src="oneRoom[i].image" alt="" class="roomImg">
    <h4 @click="modal=true; num=i;">{{ oneRoom[i].title }}</h4>
    <p>{{ oneRoom[i].price }}</p>
    <p>{{ oneRoom[i].content }}</p>
  </div>
  <div>
    <img src="./assets/room1.jpg" alt="" class="roomImg">
    <h4>{{ products[1] }}</h4>
    <p>50만원</p>
    <button type="button" @click="increase1">허위매물신고</button>
    <span>신고수 : {{ declaration[1] }}</span>
  </div>
  <div>
    <img src="./assets/room2.jpg" alt="" class="roomImg">
    <h4>{{ products[2] }}</h4>
    <p>50만원</p>
    <button type="button" @click="increase2">허위매물신고</button>
    <span>신고수 : {{ declaration[2] }}</span>
  </div>
</template>

<script>
import data from './assets/data.js';
import Discount from './Discount.vue';
import Test from './Test.vue';

export default {
  name: 'App',
  data() {
    return {
      showDiscount : true,
      oneOrigin : [...data],
      obj : { name : 'gu', age : 20},
      num : 0,
      oneRoom: data,
      modal : false,
      declaration : [0,0,0],
      products : ['역삼동원룸', '천호동원룸', '마포구원룸'],
      menu : ['home', 'shop', 'about'],
      pay : ['50만원', '60만원', '70만원'],
      htmlTxt : 'v-html 테스트 중입니다.',
    }
  },
  methods: {
    increase() {
      this.declaration[0] += 1;
    },
    increase1() {
      this.declaration[1] += 1;
    },
    increase2() {
      this.declaration[2] += 1;
    },
    open() {
      this.modal = true;
    },
    close() {
      this.modal = false;
    },
    ascendingSort() {
      this.oneRoom.sort(function(a, b) {
        return a.price - b.price
      })
    },
    descendingSort() {
      this.oneRoom.sort(function(a, b) {
        return b.price - a.price
      })
    },
    stringSort() {
      this.oneRoom.sort(function(a, b) {
        if(a.title > b.title) {
          return -1
        } else if(b > a) {
          return 1
        } else {
          return 0
        }
      })
    },
    sortBack() {
      this.oneRoom = [...this.oneOrigin]
    }
  },

  mounted() {
    setTimeout(() => {
      this.showDiscount = false;
    }, 2000)
  },

  components: {
    Discount : Discount,
    Test : Test
  }
  
}
</script>

<style scoped>
@import './assets/css/style.css';

</style>
