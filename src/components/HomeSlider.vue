<template>
  <section class="section-home-slider">
    <div class="home-slider" @mouseenter="hover=true" @mouseleave="hover=false">

      <!-- SLIDES -->
      <div
        class="home-slider-track"
        :style="{ transform: `translateX(-${activeIndex * 100}%)` }"
      >
        <div
          class="home-slider-image"
          v-for="(img, index) in images"
          :key="index"
        >
          <img :src="img" alt="Home slider" />
        </div>
      </div>

      <!-- BUTTON PREV -->
      <div
        class="home-swiper-button prev"
        :class="{ show: hover }"
        @click="prev"
      >
      </div>

      <!-- BUTTON NEXT -->
      <div
        class="home-swiper-button next"
        :class="{ show: hover }"
        @click="next"
      ></div>

      <!-- PAGINATION -->
      <div class="swiper-pagination-bullets">
        <div
          v-for="(img, index) in images"
          :key="index"
          class="swiper-home-bullet"
          :class="{ active: index === activeIndex }"
          @click="goTo(index)"
        ></div>
      </div>

    </div>
  </section>
</template>

<script>
export default {
  name: "HomeSlider",
  data() {
    return {
      activeIndex: 0,
      hover: false,
      images: [
        "https://theme.hstatic.net/200000690725/1001078549/14/slide_1_img.jpg?v=1050",
        "https://theme.hstatic.net/200000690725/1001078549/14/slide_2_img.jpg?v=1050",
        "https://theme.hstatic.net/200000690725/1001078549/14/slide_3_img.jpg?v=1050",
        "https://theme.hstatic.net/200000690725/1001078549/14/slide_4_img.jpg?v=1050",
      ],
    };
  },
  methods: {
    next() {
      this.activeIndex =
        (this.activeIndex + 1) % this.images.length;
    },
    prev() {
      this.activeIndex =
        (this.activeIndex - 1 + this.images.length) %
        this.images.length;
    },
    goTo(index) {
      this.activeIndex = index;
    },
  },
};
</script>

<style scoped>
/* SECTION FULL WIDTH */
.section-home-slider {
  width: 100%;
  margin-top: 100px;
}

/* SLIDER ROOT */
.home-slider {
  position: relative;
  width: 100%;
  overflow: hidden;
}

/* TRACK */
.home-slider-track {
  display: flex;
  width: 100%;
  height: 100%;
  transition: transform 0.6s ease;
}

/* SLIDE */
.home-slider-image {
  min-width: 100%;
  height: 100%;
}

.home-slider-image img {
  width: 100%;
  object-fit: cover;
}

/* BUTTONS */
.home-swiper-button {
  position: absolute;
  top: 50%;
  width: 48px;
  height: 48px;
  background: #fff;
  border-radius: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  opacity: 0;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.home-swiper-button::before {
  content: "";
  width: 14px;
  height: 14px;
  border-top: 2px solid #ff0000;
  border-right: 2px solid #ff0000;
  transition: border-color 0.3s ease;
}
/* PREV */
.home-swiper-button.prev::before {
  transform: rotate(-135deg) translateX(-2px);
}

/* NEXT */
.home-swiper-button.next::before {
  transform: rotate(45deg) translateX(-2px);
}
.home-swiper-button:hover {
  background: #ff0000;
}

.home-swiper-button:hover::before {
  border-color: #fff;
}

.home-swiper-button::after {
  font-size: 14px;
  font-weight: 600;
  color: #000;
}

.home-swiper-button.prev {
  left: -60px;
}

.home-swiper-button.prev::after {
  content: " ";
}

.home-swiper-button.next {
  right: -60px;
}

.home-swiper-button.next::after {
  content: " ";

}

/* SHOW ON HOVER */
.home-swiper-button.show.prev {
  left: 20px;
  opacity: 1;
  
}

.home-swiper-button.show.next {
  right: 20px;
  opacity: 1;
}

/* PAGINATION */
.swiper-pagination-bullets {
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
  z-index: 299;
}

.swiper-home-bullet {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: #cccccc;
  cursor: pointer;
  transition: background 0.3s;
}

.swiper-home-bullet.active {
  background: #ff0000;
}
</style>
