<template>
  <section class="sale-section">

    <!-- HEADER -->
    <div class="sale-header">

      <h2>
        <a href="/collections/sale">SẢN PHẨM SALE TẾT 2026</a>
      </h2>
    
      <div class="sale-nav">
        <div class="sale-nav-btn-prev" :class="{ disabled: isPrevDisabled }" @click="prev">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 511.993 511.993"><g><g><g><path d="M487.292,235.408H20.59c-11.372,0-20.59,9.224-20.59,20.59c0,11.366,9.217,20.59,20.59,20.59h466.702 c11.372,0,20.59-9.217,20.59-20.59C507.882,244.625,498.665,235.408,487.292,235.408z"></path></g></g><g><g><path d="M505.96,241.434L304.187,39.653c-8.044-8.037-21.07-8.037-29.114,0c-8.044,8.044-8.044,21.084,0,29.121l187.216,187.223 L275.073,443.221c-8.044,8.037-8.044,21.077,0,29.114c4.022,4.022,9.286,6.033,14.557,6.033s10.535-2.011,14.557-6.033	l201.773-201.78C514.004,262.511,514.004,249.47,505.96,241.434z"></path></g></g></g></svg>
        </div>

        <div class="sale-nav-btn-next" :class="{ disabled: isNextDisabled }" @click="next">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 511.993 511.993"><g><g><g><path d="M487.292,235.408H20.59c-11.372,0-20.59,9.224-20.59,20.59c0,11.366,9.217,20.59,20.59,20.59h466.702 c11.372,0,20.59-9.217,20.59-20.59C507.882,244.625,498.665,235.408,487.292,235.408z"></path></g></g><g><g><path d="M505.96,241.434L304.187,39.653c-8.044-8.037-21.07-8.037-29.114,0c-8.044,8.044-8.044,21.084,0,29.121l187.216,187.223 L275.073,443.221c-8.044,8.037-8.044,21.077,0,29.114c4.022,4.022,9.286,6.033,14.557,6.033s10.535-2.011,14.557-6.033	l201.773-201.78C514.004,262.511,514.004,249.47,505.96,241.434z"></path></g></g></g></svg>
        </div>
      </div>
    </div>

    <!-- SWIPER -->
    <div class="sale-viewport">
      <div class="sale-track" :style="{ transform: `translateX(-${translateX}px)` }">

        <div v-for="(item, index) in productsList" :key="item.slug" class="sale-card">
          
          <!-- IMAGE -->
          <div class="sale-card-image">
            <RouterLink :to="`${item.slug}`">
              <img class="img-main" :src="item.image" />
              <img
                class="img-hover"
                :src="item.images?.[1]?.master || item.image"
              />
            </RouterLink>
            <!-- ACTIONS -->
            <div class="sale-actions">
              <div class="btn-cart">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 22 22"><path d="M15.95 6H19.7V17.875C19.7 18.7344 19.3875 19.4635 18.7625 20.0625C18.1635 20.6875 17.4344 21 16.575 21H5.325C4.46563 21 3.72344 20.6875 3.09844 20.0625C2.49948 19.4635 2.2 18.7344 2.2 17.875V6H5.95C5.95 4.61979 6.43177 3.44792 7.39531 2.48438C8.3849 1.49479 9.56979 1 10.95 1C12.3302 1 13.5021 1.49479 14.4656 2.48438C15.4552 3.44792 15.95 4.61979 15.95 6ZM13.1375 3.8125C12.5385 3.1875 11.8094 2.875 10.95 2.875C10.0906 2.875 9.34844 3.1875 8.72344 3.8125C8.12448 4.41146 7.825 5.14062 7.825 6H14.075C14.075 5.14062 13.7625 4.41146 13.1375 3.8125ZM17.825 17.875V7.875H15.95V9.4375C15.95 9.69792 15.8589 9.91927 15.6766 10.1016C15.4943 10.2839 15.2729 10.375 15.0125 10.375C14.7521 10.375 14.5307 10.2839 14.3484 10.1016C14.1661 9.91927 14.075 9.69792 14.075 9.4375V7.875H7.825V9.4375C7.825 9.69792 7.73385 9.91927 7.55156 10.1016C7.36927 10.2839 7.14792 10.375 6.8875 10.375C6.62708 10.375 6.40573 10.2839 6.22344 10.1016C6.04115 9.91927 5.95 9.69792 5.95 9.4375V7.875H4.075V17.875C4.075 18.2135 4.19219 18.5 4.42656 18.7344C4.68698 18.9948 4.98646 19.125 5.325 19.125H16.575C16.9135 19.125 17.2 18.9948 17.4344 18.7344C17.6948 18.5 17.825 18.2135 17.825 17.875Z"></path></svg>
                <span>Thêm vào giỏ</span>
              </div>
              <div class="btn-quickview" @click.stop="openQuickView(item)">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 577.029 577.029"><g><g><path d="M288.514,148.629c73.746,0,136.162,33.616,175.539,61.821c46.652,33.415,70.66,65.737,76.885,78.065c-6.232,12.327-30.232,44.649-76.885,78.065c-39.377,28.204-101.793,61.82-175.539,61.82c-73.746,0-136.161-33.616-175.539-61.82c-46.661-33.416-70.66-65.738-76.894-78.065c6.234-12.328,30.233-44.65,76.885-78.065C152.353,182.245,214.768,148.629,288.514,148.629 M288.514,113.657C129.176,113.657,0,253.543,0,288.515s129.176,174.857,288.514,174.857c159.339,0,288.515-139.886,288.515-174.857S447.854,113.657,288.514,113.657L288.514,113.657zM288.514,183.601c-57.939,0-104.914,46.975-104.914,104.914c0,57.938,46.975,104.914,104.914,104.914s104.914-46.976,104.914-104.914C393.428,230.576,346.453,183.601,288.514,183.601z M260.266,288.515c-24.515,0-44.388-19.873-44.388-44.388c0-24.515,19.873-44.387,44.388-44.387c24.515,0,44.388,19.873,44.388,44.387C304.654,268.642,284.781,288.515,260.266,288.515z"></path></g></g></svg>
                </div>
            </div>
          </div>
          
          <!-- INFO -->
          <div class="sale-card-title">

            <div class="variant">
              <span>+{{ item.colors.length }} Màu sắc</span>
              <span>+{{ item.sizes.length }} Kích thước</span>
            </div>

            <RouterLink :to="`${item.slug}`">
              <div class="title">
                {{ item.title }}
              </div>
            </RouterLink>
            <div class="price">
              <span class="sale-price">{{ formatPrice(item.price) }}</span>
              <span class="original-price">
                {{ formatPrice(item.price * 2) }}
              </span>
            </div>

          </div>
        </div>

      </div>
    </div>

    <!-- QUICKVIEW POPUP -->
    <div v-if="showQuickView && currentProduct" class="quickview-overlay" @click="closeQuickView">
        <div class="quickview-popup" @click.stop>
            <div class="quickview-close" @click="closeQuickView"></div>
            <div class="quickview-gallery">
            <!-- SWIPER 1 -->
            <div class="swiper1">
                <div
                class="swiper1-track"
                :style="{ transform: `translateX(-${activeImage * 100}%)` }"
                >
                <img
                    v-for="(img, i) in galleryImages"
                    :key="i"
                    :src="img"
                />
                </div>

                <div
                class="swiper-nav left" :class="{ disabled: isImagePrevDisabled }" @click="prevImage">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 511.993 511.993" style="transform: rotate(180deg);"><g><g><g><path d="M487.292,235.408H20.59c-11.372,0-20.59,9.224-20.59,20.59c0,11.366,9.217,20.59,20.59,20.59h466.702 c11.372,0,20.59-9.217,20.59-20.59C507.882,244.625,498.665,235.408,487.292,235.408z"></path></g></g><g><g><path d="M505.96,241.434L304.187,39.653c-8.044-8.037-21.07-8.037-29.114,0c-8.044,8.044-8.044,21.084,0,29.121l187.216,187.223 L275.073,443.221c-8.044,8.037-8.044,21.077,0,29.114c4.022,4.022,9.286,6.033,14.557,6.033s10.535-2.011,14.557-6.033	l201.773-201.78C514.004,262.511,514.004,249.47,505.96,241.434z"></path></g></g></g></svg>
                </div>

                <div class="swiper-nav right" :class="{ disabled: isImageNextDisabled }" @click="nextImage">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 511.993 511.993"><g><g><g><path d="M487.292,235.408H20.59c-11.372,0-20.59,9.224-20.59,20.59c0,11.366,9.217,20.59,20.59,20.59h466.702 c11.372,0,20.59-9.217,20.59-20.59C507.882,244.625,498.665,235.408,487.292,235.408z"></path></g></g><g><g><path d="M505.96,241.434L304.187,39.653c-8.044-8.037-21.07-8.037-29.114,0c-8.044,8.044-8.044,21.084,0,29.121l187.216,187.223 L275.073,443.221c-8.044,8.037-8.044,21.077,0,29.114c4.022,4.022,9.286,6.033,14.557,6.033s10.535-2.011,14.557-6.033	l201.773-201.78C514.004,262.511,514.004,249.47,505.96,241.434z"></path></g></g></g></svg>
                </div>
            </div>

            <!-- SWIPER 2 -->
            <div class="swiper2">
                <div
                class="swiper2-track"
                :style="{ transform: `translateX(-${thumbTranslateX}px)` }"
                >
                <div
                    v-for="(img, index) in miniImages"
                    :key="index"
                    class="mini-image"
                    :class="{ active: index === activeImage }"
                    @click="selectImage(index)"
                >
                    <img :src="img" />
                </div>

                </div>

                <div class="swiper-nav left" :class="{ disabled: isThumbPrevDisabled }" @click="prevThumbs" style="width: 26px; height: 26px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 511.993 511.993" style="transform: rotate(180deg);"><g><g><g><path d="M487.292,235.408H20.59c-11.372,0-20.59,9.224-20.59,20.59c0,11.366,9.217,20.59,20.59,20.59h466.702 c11.372,0,20.59-9.217,20.59-20.59C507.882,244.625,498.665,235.408,487.292,235.408z"></path></g></g><g><g><path d="M505.96,241.434L304.187,39.653c-8.044-8.037-21.07-8.037-29.114,0c-8.044,8.044-8.044,21.084,0,29.121l187.216,187.223 L275.073,443.221c-8.044,8.037-8.044,21.077,0,29.114c4.022,4.022,9.286,6.033,14.557,6.033s10.535-2.011,14.557-6.033	l201.773-201.78C514.004,262.511,514.004,249.47,505.96,241.434z"></path></g></g></g></svg>
                </div>

                <div class="swiper-nav right" :class="{ disabled: isThumbNextDisabled }" @click="nextThumbs" style="width: 26px; height: 26px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 511.993 511.993"><g><g><g><path d="M487.292,235.408H20.59c-11.372,0-20.59,9.224-20.59,20.59c0,11.366,9.217,20.59,20.59,20.59h466.702 c11.372,0,20.59-9.217,20.59-20.59C507.882,244.625,498.665,235.408,487.292,235.408z"></path></g></g><g><g><path d="M505.96,241.434L304.187,39.653c-8.044-8.037-21.07-8.037-29.114,0c-8.044,8.044-8.044,21.084,0,29.121l187.216,187.223 L275.073,443.221c-8.044,8.037-8.044,21.077,0,29.114c4.022,4.022,9.286,6.033,14.557,6.033s10.535-2.011,14.557-6.033	l201.773-201.78C514.004,262.511,514.004,249.47,505.96,241.434z"></path></g></g></g></svg>
                </div>
            </div>

            </div>

            <div class="quickview-infomation">
            <!-- HEADER -->
            <div class="info-header">
                <div class="product-name">
                {{ currentProduct.title }}
                </div>

                <div class="product-sku">
                <span>Mã sản phẩm: <strong>GWCL50171PE00RB_DBR-S</strong></span>
                <span>Tình trạng: <strong>Còn hàng</strong></span>
                <span>Thương hiệu: <strong>TORANO</strong></span>
                </div>
            </div>

            <!-- BODY -->
            <div class="info-body">

                <div class="product-price">
                <span class="pro-title">Giá:</span>
                <span class="pro-price">
                    {{ formatPrice(currentProduct.price) }}
                </span>
                <del>
                    {{ formatPrice(currentProduct.price * 2) }}
                </del>
                <span class="pro-percent">-50%</span>

                </div>

                <div class="product-variants">

                <!-- COLOR TITLE -->
                <div class="pro-title">
                    Màu sắc:
                    <span class="selected-color">{{ selectedColor }}</span>
                </div>

                <!-- COLOR SELECT -->
                <div class="select-swap">
                    <div
                    v-for="color in currentProduct.colors"
                    :key="color"
                    class="select-color"
                    :class="{ active: selectedColor === color }"
                    @click="selectedColor = color"
                    >
                    {{ color }}
                    
                    </div>
                </div>

                <!-- SIZE TITLE -->
                <div class="pro-title">
                    Kích thước:
                </div>

                <!-- SIZE SELECT -->
                <div class="select-swap">
                    <div
                    v-for="size in allSizes"
                    :key="size"
                    class="select-size"
                    :class="{
                        active: selectedSize === size,
                        disabled: !currentProduct.sizes.includes(size)
                    }"
                    @click="currentProduct.sizes.includes(size) && (selectedSize = size)"
                    >
                    {{ size }}
                    
                    
                    </div>
                </div>

                </div>


                <div class="product-quantity">
                <div class="pro-title">Số lượng:</div>

                <div class="plus-minus">
                    <button class="icon-minus" :disabled="quantity === 1" @click="quantity > 1 && quantity--">
                    <img src="/src/assets/icons/minus.png" />
                    </button>

                    <input
                    class="quantity"
                    type="number"
                    v-model="quantity"
                    min="1"
                    />

                    <button class="icon-plus" @click="quantity++">
                    <img src="/src/assets/icons/plus.png" />
                    </button>
                </div>
                </div>


                <div class="product-actions">
                <button class="btn-add-cart">Thêm vào giỏ</button>
                </div>


                <div class="product-share">
                <div class="pro-title">Chia sẻ:</div>

                <div
                    v-for="icon in shareIcons"
                    :key="icon.name"
                    class="icon-share"
                >
                    <img :src="icon.src" />
                    <span class="tooltip-hover">{{ icon.name }}</span>
                </div>
                </div>


                <div class="product-viewdetail">
                <a href="#">Xem chi tiết sản phẩm  >></a>
                </div>

            </div>
            </div>

        </div>
    </div>


  </section>
</template>

<script>

import saleHover from "../assets/categories/sale-loop.webp";
import { products } from "/src/data/products.js";




export default {
  name: "CategorySectionSale",

  data() {
    return {
      currentIndex: 0,
      itemsPerView: 6,
      cardWidth: 230,
      gap: 24,
      thumbIndex: 0,        // trang hiện tại của mini image
      thumbsPerView: 1,    // mỗi lần hiện 5 ảnh.
       
      thumbSize: 83,       // 53px + margin (ước lượng an toàn)
      hoverImage: saleHover,
      showQuickView: false,
      currentProduct: null,
      activeImage: 0,
      quantity: 1,
      galleryImages: [],
      selectedColor: null,
      selectedSize: null,
      productsList: [],
      miniImages: [],

      



      
      allColors: [
        "Red", "Green", "Blue", "Yellow",
        "Purple", "Orange", "Pink", "Cyan",
        "Magenta", "Black", "White", "Gray"
      ],

      allSizes: ["S", "M", "L", "XL"],

      shareIcons: [
        { name: "facebook", src: new URL("../assets/icons/facebook.svg", import.meta.url).href },
        { name: "pinterest", src: new URL("../assets/icons/pinterest.svg", import.meta.url).href },
        { name: "youtube", src: new URL("../assets/icons/youtube.svg", import.meta.url).href },
        { name: "twitter", src: new URL("../assets/icons/twitter.svg", import.meta.url).href },
        { name: "dropbox", src: new URL("../assets/icons/dropbox.svg", import.meta.url).href },
      ],

    };
    
  },
  
  computed: {
    maxIndex() {
      return this.productsList.length - this.itemsPerView;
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
    // ✅ MINI SWIPER
    thumbTranslateX() {
      return this.thumbIndex * this.thumbsPerView * this.thumbSize;
    },

    maxThumbIndex() {
      return Math.ceil(this.galleryImages.length / this.thumbsPerView) - 1;
    },
    // SWIPER 1
    isImagePrevDisabled() {
      return this.activeImage === 0;
    },

    isImageNextDisabled() {
      return this.activeImage === this.galleryImages.length - 1;
    },

    // SWIPER 2 (theo thumbIndex)
    isThumbPrevDisabled() {
      return this.thumbIndex === 0;
    },

    isThumbNextDisabled() {
      return this.thumbIndex === this.maxThumbIndex;
    },
    
  },

  methods: {
    next() {
      if (this.currentIndex < this.maxIndex) this.currentIndex++;
    },
    prev() {
      if (this.currentIndex > 0) this.currentIndex--;
    },
    openQuickView(item) {
      this.currentProduct = item;

      this.galleryImages = item.images.map(i => i.master);
      this.miniImages = item.images.map(i => i.compact);

      this.activeImage = 0;
      this.thumbIndex = 0;

      this.selectedColor = item.colors[0] || null;
      this.selectedSize = item.sizes[0] || null;

      this.showQuickView = true;
    },
    formatPrice(value) {
      if (!value) return "—";
      return value.toLocaleString("vi-VN") + "đ";
    },


    closeQuickView() {
      this.showQuickView = false;
    },
    nextImage() {
      if (this.activeImage < this.galleryImages.length - 1) {
        this.activeImage++;

        // 🔗 đồng bộ mini swiper (1 ảnh 1 lần)
        const targetThumbPage = Math.floor(
          this.activeImage / this.thumbsPerView
        );
        this.thumbIndex = Math.min(targetThumbPage, this.maxThumbIndex);
      }
    },

    prevImage() {
      if (this.activeImage > 0) {
        this.activeImage--;

        const targetThumbPage = Math.floor(
          this.activeImage / this.thumbsPerView
        );
        this.thumbIndex = Math.max(targetThumbPage, 0);
      }
    },

    
    
    nextThumbs() {
      if (this.thumbIndex < this.maxThumbIndex) {
        this.thumbIndex++;
      }
    },

    prevThumbs() {
      if (this.thumbIndex > 0) {
        this.thumbIndex--;
      }
    },
    selectImage(index) {
      this.activeImage = index;
      this.thumbIndex = Math.floor(index / this.thumbsPerView);
    },
  
  },
  created() {
    // products là object → convert sang array và lấy tối đa 20 sản phẩm
    this.productsList = Object.values(products).slice(0, 20);
  },
};
</script>

<style scoped>
/* ROOT */
.sale-section {
  margin-top: 80px;
  overflow: hidden;
  background-color: #FAEFEC;
  padding-bottom: 60px;
  padding-top: 60px;
}

/* HEADER */
.sale-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  
}

.sale-header h2 a {
  text-decoration: none;
  color: #000;
}

/* NAV */
.sale-nav {
  display: flex;
 
}

.sale-nav-btn-prev,
.sale-nav-btn-next {
  width: 40px;
  
  cursor: pointer;
  transition: all 0.3s ease;
 
}
.sale-nav-btn-prev svg {
  transform: rotate(180deg);
}
.sale-nav-btn-prev.disabled, .sale-nav-btn-next.disabled {
  opacity: 0.3;
  pointer-events: none;
}

/* VIEWPORT */
.sale-viewport {
  overflow: hidden;
}

/* TRACK */
.sale-track {
  display: flex;
  transition: transform 0.5s ease;
}



/* IMAGE */


.sale-card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
  display: block;
  text-decoration: none;
  color: inherit;
  
}

.sale-card:hover img {
  transform: scale(1.08);
}

/* TITLE */
.sale-card-title {
  width: 230px;
  height: 92px;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  color: #000;
}

.sale-card-title h3 {
  font-size: 16px;
  font-weight: 500;
}

.sale-card-title a {
  text-decoration: none;
  color: #000;
}

/* CARD */
.sale-card {
  flex: 0 0 230px;
  width: 230px;
  height: 406px;
  margin-right: 24px;
  background: #fff;
  cursor: pointer;
}


/* IMAGE */
.sale-card-image {
  position: relative;
  width: 230px;
  height: 294px;
  overflow: hidden;
}


.sale-card-image img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.3s ease;
}

.img-hover {
  opacity: 0;
}

.sale-card-image:hover .img-hover {
  opacity: 1;
}

.sale-card-image:hover .img-main {
  opacity: 0;
}

/* ACTIONS */
.sale-actions {
  padding: 0 20px;
  position: absolute;
  bottom: -40px;
  left: 0;
  width: 230px;
  height: 40px;
  display: flex;
  transition: bottom 0.3s ease;
}

.sale-card-image:hover .sale-actions {
  bottom: 7px;
}

.btn-cart {
  position: relative;
  width: 150px;
  height: 40px;
  background: #fff;
  color: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  margin-right: 10px;
  border-radius: 4px;
  overflow: hidden;           /* bắt buộc */
  cursor: pointer;
}

/* LỚP NỀN CHẠY */
.btn-cart::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: red;

  transform: translateX(-100%); /* ẩn bên trái */
  transition: transform 0.4s ease;
  z-index: 0;
}

/* HOVER → CHẠY TỪ TRÁI SANG */
.btn-cart:hover::before {
  transform: translateX(0);
}

/* TEXT & SVG NẰM TRÊN */
.btn-cart span,
.btn-cart svg {
  position: relative;
  z-index: 1;
  transition: color 0.3s ease, fill 0.3s ease;
}

/* ĐỔI MÀU KHI HOVER */
.btn-cart:hover {
  color: #fff;
}

.btn-cart:hover svg {
  fill: #fff;
}

/* SVG */
.btn-cart svg {
  margin-right: 6px;
  fill: #000;
}
.btn-quickview {
  width: 40px;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 4px;
}
.btn-quickview svg {
  width: 18px;
  height: 18px;
  fill: #fff;
}

/* INFO */
.sale-card-title {
  padding: 10px;
}

.variant {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #777;
}

.title {
  margin: 6px 0;
  font-size: 14px;
}

.price {
  display: flex;
  gap: 8px;
  align-items: center;
}

.sale-price {
  color: #d32f2f;
  font-weight: 600;
}

.original-price {
  color: #999;
  text-decoration: line-through;
  font-size: 13px;
}

/* QUICKVIEW */
.quickview-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.quickview-popup {
  position: relative;
  display: flex;
  gap: 20px;
  background-color: white;
  padding: 25px 20px;
}

/* LEFT */
.quickview-gallery {
  width: 398px;
}

.swiper1 {
  position: relative;
  width: 398px;
  height: 509px;
  overflow: hidden;
}

.swiper1-track {
  display: flex;
  width: 100%;
  height: 100%;
  transition: transform 0.45s ease;
}

.swiper1-track img {
  flex: 0 0 100%;
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
  pointer-events: none;
}

.swiper2 {
  position: relative;
  width: 398px;
  overflow: hidden;
  margin-top: 15px;
}

.swiper2-track {
  display: flex;
  transition: transform 0.4s ease;
}

.mini-image {
  width: 53px;
  height: 68px;
  margin: 15px;
  flex: 0 0 auto; 
  cursor: pointer;
  border: 2px solid transparent;
}

.mini-image.active {
  border-color: red;
}

.mini-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.swiper-nav {
  display: flex;
  position: absolute;
  top: calc(50% - 20px);
  width: 40px;
  height: 40px;
  background: #fff;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 50%;

  opacity: 1; /* LUÔN 1 */
  visibility: hidden;
  transform: scale(0);

  transition: all 300ms ease;
}

.swiper-nav,
.swiper-nav * {
  user-select: none;
  -webkit-user-select: none;
  -ms-user-select: none;
}
/* disabled chỉ điều khiển opacity */
.swiper-nav.disabled {
  opacity: 0.3;
  pointer-events: none;
}

/* hover chỉ hiện + scale */
.swiper1:hover .swiper-nav,
.swiper2:hover .swiper-nav {
  visibility: visible;
  transform: scale(1);
}


.swiper-nav.left { 
  left: 0; 
}
.swiper-nav.right { 
  right: 0;
}

/* RIGHT */
.quickview-infomation {
  width: 398px;
}

.info-header {
  width: 374px;
}

.product-name {
  height: 48px;
  font-weight: 600;
  font-size: 20px;
}

.product-sku {
  margin-bottom: 30px;
}
.product-sku span {
  display: block;
  font-size: 12px;
  color: #666;
  
}

.info-body > div {
  margin-bottom: 30px;
}

.product-price {
  padding: 15px;
  background-color: #fafafa;
  gap:10px;
}

.pro-price {
  color: red;
  font-weight: 600;
  margin-right: 15px;
}

.pro-percent {
  color: #fff;
  margin-left: 15px;
  background: #ff0000;
  padding: 2px 10px;
  border-radius: 10px;
  font-weight: 600;
}
.product-price del {
  color: #9e9e9e;
}
.product-variants {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* PRODUCT QUANTITY */
.product-quantity {
  display: flex;
  align-items: center;
  gap: 15px;
}

.plus-minus {
  width: 120px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.plus-minus button,
.plus-minus input {
  width: 40px;
  height: 40px;
  border: 0;
  padding: 0;
  text-align: center;
  cursor: pointer;

}

.plus-minus input {
  border-left: none;
  border-right: none;
  font-size: 14px;
}

.plus-minus img {
  width: 16px;
  height: 16px;
}

.icon-minus,
.icon-plus {
  background: rgba(0, 0, 0, 0.03);
  border: 1px solid #ccc;
  display: flex;
  align-items: center;
  justify-content: center;

}

.icon-minus img,
.icon-plus img {
  width: 16px;
  height: 16px;
  filter: invert(65%) sepia(5%) saturate(200%) hue-rotate(180deg);
  transition: filter 0.2s ease;
}

.icon-minus:hover img,
.icon-plus:hover img {
  filter: invert(0%);
}

.product-actions {
  width: 100%;
}

.btn-add-cart {
  position: relative;
  width: 100%;
  height: 50px;
  background: #e70505;
  color: #fff;
  font-weight: 600;
  font-size: 15px;
  border: none;
  cursor: pointer;
  overflow: hidden;
  z-index: 1;
}

.btn-add-cart::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #ff0000;
  transform: translateX(-100%);
  transition: transform 0.5s ease;
  z-index: -1; /* ⬅️ QUAN TRỌNG */
}

.btn-add-cart:hover::before {
  transform: translateX(0);
}


.btn-add-cart span,
.btn-add-cart {
  position: relative;
  z-index: 1;
}

/* căn giữa nút của swiper2 */
.swiper2 .swiper-nav {
  top: 40%;
}
.swiper2 .swiper-nav.left {
  left: 10px;
}
.swiper2 .swiper-nav.right {
  right: 10px;
}
.pro-title {
  font-size: 14px;
  font-weight: 500;
  margin-right: 30px;
}

/* COMMON */
.select-swap {
  display: flex;
  gap: 10px;
}

/* COLOR */
.select-color,
.select-size {
  width: 70px;
  height: 36px;
  border: 1px solid #ccc;
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  user-select: none;
  border-radius: 4px;
}

/* DISABLED SIZE */
.select-size.disabled {
  background: #f0f0f0;
  color: #999;
  cursor: not-allowed;
  border-color: #ddd;
}

.product-share {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 30px;
}

.icon-share {
  width: 30px;
  height: 30px;
  margin: 0 5px;
  position: relative;
  z-index: 10;
  cursor: pointer;
}

.icon-share img {
  width: 100%;
  height: 100%;
}

.tooltip-hover {
  position: absolute;
  top: -36px;
  left: 50%;
  transform: translateX(-50%);
  width: 61px;
  height: 24px;
  background: #17191a;
  color: #fff;
  font-size: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease;
  border-radius: 3px;
  text-transform: capitalize;
  z-index: 9999;
}

.icon-share:hover .tooltip-hover {
  opacity: 1;
}

input.quantity::-webkit-inner-spin-button,
input.quantity::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/* CHECK MARK ICON – ACTIVE COLOR & SIZE */
.select-color.active::before,
.select-size.active::before {
  content: "";
  position: absolute;
  top: -1px;
  right: -1px;

  width: 19px;
  height: 19px;
  background-color: #ff0000;
  clip-path: polygon(100% 0, 0 0, 100% 100%);
  border-bottom-left-radius: 4px;
  z-index: 1;
  border-radius: 4px;
}

.select-color.active::after,
.select-size.active::after {
  content: "";
  position: absolute;
  top: -1px;
  right: -1px;

  width: 19px;
  height: 19px;

  background-image: url("/src/assets/icons/check-mark.svg");
  background-repeat: no-repeat;
  background-position: center;
  background-size: 19px 19px;

  z-index: 2;
}

.product-viewdetail a{
  text-decoration: underline;
    display: inline-block;
    color: #000;
}

.sale-header h2:before{
  content: "";
  background-color: #ff0000;
  border-radius: 100%;
  display: block;
  left: 10px;
  width: 10px;
  height: 10px;
  position: absolute;
  top: calc(50% - 5px);
}

.sale-header h2.after{
  content: "";
    background-color: var(--home-flashsale-color-light);
    border-radius: 100%;
    display: block;
    right: 10px;
    width: 10px;
    height: 10px;
    position: absolute;
    top: calc(50% - 5px);
}

.quickview-close {
  position: absolute;
  top: 10px;
  right: 10px;

  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;

  background: transparent;
  transition: background 0.25s ease;
}

/* hover nền xám */
.quickview-close:hover {
  background: #b9b9b9;
}

/* 2 gạch tạo dấu X */
.quickview-close::before,
.quickview-close::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;

  width: 18px;
  height: 2px;
  background: #000;

  transform-origin: center;
  transition: transform 0.35s ease;
}

/* trạng thái mặc định: X */
.quickview-close::before {
  transform: translate(-50%, -50%) rotate(45deg);
}
.quickview-close::after {
  transform: translate(-50%, -50%) rotate(-45deg);
}

/* hover → gập ngang thành dấu trừ */
.quickview-close:hover::before {
  transform: translate(-50%, -50%) rotate(0deg);
}
.quickview-close:hover::after {
  transform: translate(-50%, -50%) rotate(0deg);
}
.selected-color {
  color: #4ea8cd;
  font-weight: 500;
}

</style>
