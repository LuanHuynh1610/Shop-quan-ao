<template>
  <div class="product-detail" v-if="product">
    <div class="product-wrapper">

      <!-- LEFT: GALLERY -->
      <div class="product-gallery">

        <div class="gallery-zoom-wrapper">
          <!-- SWIPER 1 -->
          <div
            class="product-gallery-swiper1"
            @mouseenter="zoomActive = true"
            @mouseleave="zoomActive = false"
            @mousemove="handleZoom"
            ref="mainImage"
          >
            <!-- TRACK -->
            <div
              class="swiper1-track"
              :style="{ transform: `translateX(-${activeImage * 100}%)` }"
            >
              <img
                v-for="(img, i) in galleryImages"
                :key="i"
                :src="img"
                draggable="false"
              />
            </div>

            <div
              class="swiper-nav left"
              :class="{ disabled: activeImage === 0 }"
              @mouseenter="zoomActive = false"
              @mouseleave="zoomActive = true"
              @click="prevImage"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 511.993 511.993" style="transform: rotate(180deg);"><g><g><g><path d="M487.292,235.408H20.59c-11.372,0-20.59,9.224-20.59,20.59c0,11.366,9.217,20.59,20.59,20.59h466.702 c11.372,0,20.59-9.217,20.59-20.59C507.882,244.625,498.665,235.408,487.292,235.408z"></path></g></g><g><g><path d="M505.96,241.434L304.187,39.653c-8.044-8.037-21.07-8.037-29.114,0c-8.044,8.044-8.044,21.084,0,29.121l187.216,187.223 L275.073,443.221c-8.044,8.037-8.044,21.077,0,29.114c4.022,4.022,9.286,6.033,14.557,6.033s10.535-2.011,14.557-6.033	l201.773-201.78C514.004,262.511,514.004,249.47,505.96,241.434z"></path></g></g></g></svg>
            </div>

            <div
              class="swiper-nav right"
              :class="{ disabled: activeImage === galleryImages.length - 1 }"
              @mouseenter="zoomActive = false"
              @mouseleave="zoomActive = true"
              @click="nextImage"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 511.993 511.993"><g><g><g><path d="M487.292,235.408H20.59c-11.372,0-20.59,9.224-20.59,20.59c0,11.366,9.217,20.59,20.59,20.59h466.702 c11.372,0,20.59-9.217,20.59-20.59C507.882,244.625,498.665,235.408,487.292,235.408z"></path></g></g><g><g><path d="M505.96,241.434L304.187,39.653c-8.044-8.037-21.07-8.037-29.114,0c-8.044,8.044-8.044,21.084,0,29.121l187.216,187.223 L275.073,443.221c-8.044,8.037-8.044,21.077,0,29.114c4.022,4.022,9.286,6.033,14.557,6.033s10.535-2.011,14.557-6.033	l201.773-201.78C514.004,262.511,514.004,249.47,505.96,241.434z"></path></g></g></g></svg>
            </div>
          </div>

          <!-- ZOOM PRODUCT -->
          <div
            class="zoom-product"
            v-show="zoomActive"
            :style="zoomStyle"
          ></div>

        </div>

        <!-- SWIPER 2 -->
        <div class="product-gallery-swiper2">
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

          <div class="swiper-nav left" :class="{ disabled: thumbIndex === 0 }" @click="prevThumbs" style="width: 26px; height: 26px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 511.993 511.993" style="transform: rotate(180deg);"><g><g><g><path d="M487.292,235.408H20.59c-11.372,0-20.59,9.224-20.59,20.59c0,11.366,9.217,20.59,20.59,20.59h466.702 c11.372,0,20.59-9.217,20.59-20.59C507.882,244.625,498.665,235.408,487.292,235.408z"></path></g></g><g><g><path d="M505.96,241.434L304.187,39.653c-8.044-8.037-21.07-8.037-29.114,0c-8.044,8.044-8.044,21.084,0,29.121l187.216,187.223 L275.073,443.221c-8.044,8.037-8.044,21.077,0,29.114c4.022,4.022,9.286,6.033,14.557,6.033s10.535-2.011,14.557-6.033	l201.773-201.78C514.004,262.511,514.004,249.47,505.96,241.434z"></path></g></g></g></svg>
          </div>

          <div class="swiper-nav right"  :class="{ disabled: thumbIndex === maxThumbIndex }" @click="nextThumbs" style="width: 26px; height: 26px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 511.993 511.993"><g><g><g><path d="M487.292,235.408H20.59c-11.372,0-20.59,9.224-20.59,20.59c0,11.366,9.217,20.59,20.59,20.59h466.702 c11.372,0,20.59-9.217,20.59-20.59C507.882,244.625,498.665,235.408,487.292,235.408z"></path></g></g><g><g><path d="M505.96,241.434L304.187,39.653c-8.044-8.037-21.07-8.037-29.114,0c-8.044,8.044-8.044,21.084,0,29.121l187.216,187.223 L275.073,443.221c-8.044,8.037-8.044,21.077,0,29.114c4.022,4.022,9.286,6.033,14.557,6.033s10.535-2.011,14.557-6.033	l201.773-201.78C514.004,262.511,514.004,249.47,505.96,241.434z"></path></g></g></g></svg>
          </div>
        </div>

      </div>

      <!-- RIGHT: INFO -->
      <div class="product-info">

        <div class="info-header">
          <div class="product-name">{{ product.title }}</div>

          <div class="product-sku">
            <span>Mã sản phẩm: <strong>DEMO-001</strong></span>
            <span>Tình trạng: <strong>Còn hàng</strong></span>
            <span>Thương hiệu: <strong>TORANO</strong></span>
          </div>
        </div>

        <div class="info-body">

          <!-- PRICE -->
          <div class="product-price">
            <span class="pro-title">Giá:</span>
            <span class="pro-price">{{ formatPrice(product.price) }}</span>
            <del>{{ formatPrice(product.price * 2) }}</del>
            <span class="pro-percent">-50%</span>
          </div>

          <!-- COLORS -->
          <div class="product-variants">
            <div class="pro-title">Màu sắc: {{ selectedColor }}</div>
            <div class="select-swap">
              <div
                v-for="color in product.colors"
                :key="color"
                class="select-color"
                :class="{ active: selectedColor === color }"
                @click="selectedColor = color"
              >
                {{ color }}
              </div>
            </div>

            <!-- SIZES -->
            <div class="pro-title">Kích thước:</div>
            <div class="select-swap">
              <div
                v-for="size in allSizes"
                :key="size"
                class="select-size"
                :class="{
                  active: selectedSize === size,
                  disabled: !product.sizes.includes(size)
                }"
                @click="product.sizes.includes(size) && (selectedSize = size)"
              >
                {{ size }}
              </div>
            </div>
          </div>

          <!-- QUANTITY -->
          <div class="product-quantity">
            <div class="pro-title">Số lượng:</div>
            <div class="plus-minus">
              <button class="icon-minus" :disabled="quantity === 1" @click="quantity > 1 && quantity--">
                <img src="/src/assets/icons/minus.png">
              </button>
              <input class="quantity" type="number" v-model="quantity" min="1" />
              <button class="icon-plus" @click="quantity++">
                <img src="/src/assets/icons/plus.png">
              </button>
            </div>
          </div>

          <!-- ACTIONS -->
          <div class="product-actions">
            <button class="btn-add-cart"><h2>Thêm vào giỏ</h2></button>
            <button class="btn-buy-now">Mua ngay</button>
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
        </div>
      </div>

    </div>
    <!-- RELATED PRODUCTS -->
    <div class="product-detail-related" v-if="relatedProducts.length">
      <div class="related-title">
        Sản phẩm liên quan
      </div>

      <div class="productcard-related">
        <ProductCard
          v-for="item in relatedProducts"
          :key="item.id"
          :product="item"
        />
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref, computed, watch  } from "vue";
import { useRoute } from "vue-router";
import { products } from "/src/data/products.js";
import ProductCard from "/src/components/ProductCard.vue";

const route = useRoute();
const slug = route.params.slug;

/* =========================
   FIND PRODUCT BY SLUG
========================= */
const product = computed(() => {
  return Object.values(products).find(
    p => p.slug === slug
  );
});
const relatedProducts = computed(() => {
  if (!product.value) return [];

  return Object.values(products)
    .filter(p =>
      p.productType === product.value.productType &&
      p.slug !== product.value.slug
    )
    .slice(0, 10);
});
/* =========================
   GALLERY IMAGES
========================= */
const galleryImages = computed(() =>
  product.value?.images?.map(img => img.master) || []
);

const miniImages = computed(() =>
  product.value?.images?.map(img => img.compact) || []
);



/* =========================
   SWIPER STATE
========================= */
const activeImage = ref(0);
const thumbIndex = ref(0);
const thumbsPerView = 1;
const thumbSize = 83;

const thumbTranslateX = computed(() =>
  thumbIndex.value * thumbsPerView * thumbSize
);

const maxThumbIndex = computed(() =>
  Math.ceil(galleryImages.value.length / thumbsPerView) - 1
);

/* =========================
   PRODUCT VARIANTS
========================= */
const selectedColor = ref(null);
const selectedSize = ref(null);

watch(product, (p) => {
  if (!p) return;
  selectedColor.value = p.colors?.[0];
  selectedSize.value = p.sizes?.[0];
}, { immediate: true });
const quantity = ref(1);

const allSizes = ["S", "M", "L", "XL"];

/* =========================
   SWIPER HANDLERS
========================= */
const nextImage = () => {
  if (activeImage.value < galleryImages.value.length - 1) {
    activeImage.value++;
    thumbIndex.value = Math.floor(activeImage.value / thumbsPerView);
  }
};

const prevImage = () => {
  if (activeImage.value > 0) {
    activeImage.value--;
    thumbIndex.value = Math.floor(activeImage.value / thumbsPerView);
  }
};

const selectImage = (i) => {
  activeImage.value = i;
  thumbIndex.value = Math.floor(i / thumbsPerView);
};

const nextThumbs = () => {
  if (thumbIndex.value < maxThumbIndex.value) thumbIndex.value++;
};

const prevThumbs = () => {
  if (thumbIndex.value > 0) thumbIndex.value--;
};

/* =========================
   PRICE FORMAT
========================= */
const formatPrice = (v) =>
  v.toLocaleString("vi-VN") + "đ";

/* =========================
   IMAGE ZOOM
========================= */
const zoomActive = ref(false);
const zoomStyle = ref({});
const mainImage = ref(null);
const ZOOM_SCALE = 1.5;

const handleZoom = (e) => {
  const rect = mainImage.value.getBoundingClientRect();

  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;

  zoomStyle.value = {
    backgroundImage: `url(${galleryImages.value[activeImage.value]})`,
    backgroundSize: `${ZOOM_SCALE * 100}%`,
    backgroundPosition: `${x}% ${y}%`
  };
};

const shareIcons = [
  { name: "facebook", src: new URL("../assets/icons/facebook.svg", import.meta.url).href },
  { name: "pinterest", src: new URL("../assets/icons/pinterest.svg", import.meta.url).href },
  { name: "youtube", src: new URL("../assets/icons/youtube.svg", import.meta.url).href },
  { name: "twitter", src: new URL("../assets/icons/twitter.svg", import.meta.url).href },
  { name: "dropbox", src: new URL("../assets/icons/dropbox.svg", import.meta.url).href },
];

</script>



<style scoped>

.product-wrapper {
  display: flex;
  gap: 40px;
  margin-top: 120px;
}

.product-gallery {
  width: 30%;
  padding: 10px 20px 10px 40px;
}

.product-info {
  width: 710px;
  height: 536px;
  padding-top: 10px;
}

.product-gallery-swiper1 {
  overflow: hidden;
  position: relative;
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
.product-gallery-swiper2 {
  width: 433px;
  height: 80px;
  margin-top: 15px;
  overflow: hidden;
  position: relative;
}

.product-actions {
  display: flex;
  gap: 10px;
}

.btn-buy-now {
  width: 100%;
  height: 50px;
  background: #e70505;
  color: #fff;
  font-weight: 600;
  border: none;
  cursor: pointer;
}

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

.sale-nav-btn {
  width: 40px;
  
  cursor: pointer;
  transition: all 0.3s ease;
 
}

.sale-nav-btn.disabled {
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
  bottom: 0;
}

.btn-cart {
  width: 150px;
  background: #000;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}

.btn-quickview {
  width: 40px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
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
}

.swiper1 img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-gallery-swiper2 {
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

.product-gallery-swiper1:hover .swiper-nav,
.product-gallery-swiper2:hover .swiper-nav {
  visibility: visible;
  transform: scale(1);
}

.swiper-nav.left { 
  left: 0; 
}
.swiper-nav.right { 
  right: 0; 
}

.swiper-nav,
.swiper-nav * {
  user-select: none;
  -webkit-user-select: none;
  -ms-user-select: none;
}
.product-gallery-swiper2 .swiper-nav {
  top: 40%;
}
.product-gallery-swiper2 .swiper-nav.left {
  left: 10px;
}
.product-gallery-swiper2 .swiper-nav.right {
  right: 10px;
}
/* RIGHT */
.quickview-infomation {
  width: 398px;
}

.info-header {
  width: 700px;
}

.product-name {
  height: 48px;
  font-weight: 600;
  font-size: 20px;
}

.product-sku span {
  display: block;
  font-size: 12px;
  color: #666;
}

.info-body > div {
  margin-bottom: 15px;
}

.product-price {
  padding: 15px;
  background-color: #fafafa;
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
  padding: 0;
  text-align: center;
  border: none;
}

.plus-minus input {
  border-left: none;
  border-right: none;
  font-size: 14px;
}

.plus-minus button {
  cursor: pointer;
}

.plus-minus img {
  width: 16px;
  height: 16px;
}

.icon-minus,
.icon-plus {
  background-color: rgba(0, 0, 0, 0.03);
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
  background: #fff;
  color: #e70505;
  font-weight: 600;
  font-size: 15px;
  border: none;
  cursor: pointer;
  overflow: hidden;
  z-index: 1;

  border: 1px solid #e70505;
}

.btn-add-cart::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #ff0000;
  transform: translateX(-100%);
  transition: transform 0.5s ease;
  z-index: -1; /* ⬅️ QUAN TRỌNG */
  color: #fff;
}
.btn-add-cart h2 {
  font-size: 15px;
}
.btn-add-cart:hover h2 {
  color: #fff;
  font-size: 15px;
}

.btn-add-cart:hover::before {
  transform: translateX(0);
}


.btn-add-cart span,
.btn-add-cart {
  position: relative;
  z-index: 1;
}


.swiper-nav.disabled {
  opacity: 0.3;
  pointer-events: none;
}

/* căn giữa nút của swiper2 */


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
  z-index: 1;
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

/* WRAPPER */
.gallery-zoom-wrapper {
  gap: 20px;
  position: relative;
}

/* ZOOM BOX */
.zoom-product {
  position: absolute;
  top: 0;
  left: calc(433px + 20px); /* swiper width + gap */

  width: 720px;
  height: 540.99px;

  border: 1px solid #ddd;
  background-repeat: no-repeat;
  background-color: #fff;
  overflow: hidden;
  pointer-events: none;
  z-index: 10;
}
.product-detail-related {
  max-width: 1510px;
  margin: 100px auto 0;
  padding: 0 20px;
}

.related-title {
  font-size: 37px;
  font-weight: 600;
  margin-bottom: 30px;
  text-align: center;
}

.productcard-related {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
}

</style>
