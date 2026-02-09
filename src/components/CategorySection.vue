<template>
  <section class="category-section">

    <!-- HEADER -->
    <div class="section-header">
      <h2>
        <RouterLink to="/collections">DANH MỤC SẢN PHẨM</RouterLink>
      </h2>

      <div class="nav-buttons">
        <div class="nav-btn-prev" :class="{ disabled: isPrevDisabled }" @click="prev">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 511.993 511.993"><g><g><g><path d="M487.292,235.408H20.59c-11.372,0-20.59,9.224-20.59,20.59c0,11.366,9.217,20.59,20.59,20.59h466.702 c11.372,0,20.59-9.217,20.59-20.59C507.882,244.625,498.665,235.408,487.292,235.408z"></path></g></g><g><g><path d="M505.96,241.434L304.187,39.653c-8.044-8.037-21.07-8.037-29.114,0c-8.044,8.044-8.044,21.084,0,29.121l187.216,187.223 L275.073,443.221c-8.044,8.037-8.044,21.077,0,29.114c4.022,4.022,9.286,6.033,14.557,6.033s10.535-2.011,14.557-6.033	l201.773-201.78C514.004,262.511,514.004,249.47,505.96,241.434z"></path></g></g></g></svg>
        </div>
        <div class="nav-btn-next" :class="{ disabled: isNextDisabled }" @click="next">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 511.993 511.993"><g><g><g><path d="M487.292,235.408H20.59c-11.372,0-20.59,9.224-20.59,20.59c0,11.366,9.217,20.59,20.59,20.59h466.702 c11.372,0,20.59-9.217,20.59-20.59C507.882,244.625,498.665,235.408,487.292,235.408z"></path></g></g><g><g><path d="M505.96,241.434L304.187,39.653c-8.044-8.037-21.07-8.037-29.114,0c-8.044,8.044-8.044,21.084,0,29.121l187.216,187.223 L275.073,443.221c-8.044,8.037-8.044,21.077,0,29.114c4.022,4.022,9.286,6.033,14.557,6.033s10.535-2.011,14.557-6.033	l201.773-201.78C514.004,262.511,514.004,249.47,505.96,241.434z"></path></g></g></g></svg>
        </div>
      </div>
    </div>

    <!-- SWIPER -->
    <div class="category-viewport">
      <div
        class="category-track"
        :style="{ transform: `translateX(-${translateX}px)` }"
      >
        <div
          v-for="(item, index) in categories"
          :key="item.slug"
          class="category-card"
        >
          <RouterLink :to="`/collections/${item.slug}`">
            <img :src="item.image" :alt="item.title" />

            <div class="category-card__info">
              <h3><a :href="`/collections/${item.slug}`" :aria-label="item.title">{{ item.title }}</a></h3>

              <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22"><g><path xmlns="http://www.w3.org/2000/svg" fill="currentColor" d="m4 13c-.26901 0-.50292-.0994-.70175-.2982-.19883-.1989-.29825-.4328-.29825-.7018 0-.2807.09942-.5146.29825-.7018.19883-.1988.43274-.2982.70175-.2982h16c.2807 0 .5146.0994.7018.2982.1988.1872.2982.4211.2982.7018 0 .269-.0994.5029-.2982.7018-.1872.1988-.4211.2982-.7018.2982zm9.7018 6.7018c-.1755.1988-.4094.2982-.7018.2982-.269 0-.5029-.0994-.7018-.2982-.1988-.1989-.2982-.4328-.2982-.7018 0-.2924.0994-.5263.2982-.7018l6.8948-6.8947c.0585-.0585.0994.0292.1228.2632.0234.2222.0234.4503 0 .6842-.0234.2222-.0643.3041-.1228.2456l-6.8948-6.89475c-.1988-.18713-.2982-.42105-.2982-.70175s.0994-.51462.2982-.70176c.1989-.19882.4328-.29824.7018-.29824.2924 0 .5263.09942.7018.29824l6.8947 6.89476c.2222.2105.3333.4795.3333.807 0 .3158-.1111.5848-.3333.807z"></path></g></svg>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>

  </section>
</template>



<script>
export default {
  name: "CategorySection",

  data() {
    return {
      currentIndex: 0,
      itemsPerView: 4,
      cardWidth: 352.5,
      gap: 30,

      categories: [
        {
          title: "Áo Khoác",
          slug: "ao-khoac",
          image: "https://theme.hstatic.net/200000690725/1001078549/14/home_category_1_img.jpg?v=1050",
        },
        {
          title: "Bộ Thu Đông",
          slug: "bo-thu-dong",
          image: "https://theme.hstatic.net/200000690725/1001078549/14/home_category_2_img.jpg?v=1050",
        },
        {
          title: "Quần Kaki",
          slug: "quan-kaki",
          image: "https://theme.hstatic.net/200000690725/1001078549/14/home_category_3_img.jpg?v=1050",
        },
        {
          title: "Quần Jeans",
          slug: "quan-jeans",
          image: "https://theme.hstatic.net/200000690725/1001078549/14/home_category_4_img.jpg?v=1050",
        },
        {
          title: "Polo",
          slug: "polo",
          image: "https://theme.hstatic.net/200000690725/1001078549/14/home_category_5_img.jpg?v=1050",
        },
        {
          title: "Quần âu",
          slug: "quan-au",
          image: "https://theme.hstatic.net/200000690725/1001078549/14/home_category_6_img.jpg?v=1050",
        },
        {
          title: "Áo sơ mi",
          slug: "ao-so-mi",
          image: "https://theme.hstatic.net/200000690725/1001078549/14/home_category_7_img.jpg?v=1050",
        },
        {
          title: "Áo thun",
          slug: "ao-thun",
          image: "https://theme.hstatic.net/200000690725/1001078549/14/home_category_8_img.jpg?v=1050",
        },
      ],
    };
  },

  computed: {
    maxIndex() {
      return this.categories.length - this.itemsPerView;
    },
    translateX() {
      return this.currentIndex * (this.cardWidth + this.gap);
    },
    isPrevDisabled() {
      return this.currentIndex === 0;
    },
    isNextDisabled() {
      return this.currentIndex >= this.maxIndex;
    },
  },

  methods: {
    next() {
      if (this.currentIndex < this.maxIndex) this.currentIndex++;
    },
    prev() {
      if (this.currentIndex > 0) this.currentIndex--;
    },
  },
};
</script>



<style>

h1 a, h3, h4 a, h5 a, h6 a{
  color: #000000;
  font-family: "Quicksand", sans-serif;
}
a {
  transition: all 0.3s ease-in-out;
}
a:hover{
  color: #ff0000;
}
.category-section {
  margin-top: 60px;
  overflow: hidden;
}

/* HEADER */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.section-header h2 {
  text-decoration: none;
  color: #000;
  font-size: 37px;
  font-weight: 600;
  margin: 0;
  text-align: center;
}

/* NAV BUTTONS */
.nav-buttons {
  display: flex;
}

.nav-btn-prev svg{
  width: 40px;
  transform: rotate(180deg);
  margin-right: 5px;
  cursor: pointer;
  transition: all 0.3s ease;
 
}
.nav-btn-next {
  width: 40px;
  
  cursor: pointer;
  transition: all 0.3s ease;
 
}

.nav-btn-prev.disabled, .nav-btn-next.disabled { opacity: 0.3; pointer-events: none; }
/* VIEWPORT */
.category-viewport {
  overflow: hidden;
}

/* TRACK */
.category-track {
  display: flex;
  transition: transform 0.5s ease;
}

/* CARD */
.category-card {
  flex: 0 0 352.5px;
  height: 528.75px;
  margin-right: 30px;
  position: relative;
  overflow: hidden;
  cursor: pointer;
}

/* IMAGE */
.category-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.category-card:hover img {
  transform: scale(1.08);
}

/* INFO */
.category-card__info {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;

  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  background: rgba(255, 255, 255, 0.45);
}

.category-card__info h3 {
  font-size: 22px;
  font-weight: 500;
}

.info-icon {
  position: relative;
  width: 45px;
  height: 45px;
  flex: 0 0 45px;
  margin-left: 10px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;
  cursor: pointer;
  background: #fff;
  color: #000; /* màu SVG mặc định */
}

/* background hover */
.info-icon::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #000;
  border-radius: 50%;

  opacity: 0;
  transform: scale(0.85);
  transition: all 0.25s ease;
  z-index: 0;
}

/* svg nằm trên background */
.info-icon svg {
  position: relative;
  z-index: 1;
  transition: color 0.25s ease;
}

/* hover effect */
.info-icon:hover::before {
  opacity: 1;
  transform: scale(1);
}

.info-icon:hover {
  color: #fff; /* SVG thành trắng */
}


.category-section-sale {
  margin-top: 60px;
  background: #fbe9e9;
}




</style>
