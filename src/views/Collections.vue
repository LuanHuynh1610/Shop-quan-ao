<template>
  <section class="section-collection">
    <div class="page">
      <main class="content">
        <!-- SIDEBAR -->  
        <div class="sidebar">

          <div class="filter-head">
            <h3>Bộ lọc</h3>
          </div>

          <div class="filter-options">
            <div class="filter_group">
              <div class="filter_group-subtitle" :class="{ closed: !openGroups.category }" @click="openGroups.category = !openGroups.category">
                <span>
                  Danh mục sản phẩm
                </span>
              </div>
              <transition name="slide">
                <div class="filter_group-content" v-show="openGroups.category">
                  <ul class="tree-menu">

                    <!-- 1. SẢN PHẨM MỚI -->
                    <li class="tree-item" >
                      <a @click="showAllProducts">
                        Sản phẩm mới
                      </a>
                    </li>

                    <!-- 2. DANH MỤC SALE -->
                    <li class="tree-item" :class="{ open: activeMenu === 'sale' }">
                      <a @click="toggleMenu('sale')">
                        <span>
                          Danh mục sale
                        </span>
                      </a>
                      <span class="icon-control"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" x="0" y="0" viewBox="0 0 128 128"><g><path d="m64 88c-1.023 0-2.047-.391-2.828-1.172l-40-40c-1.563-1.563-1.563-4.094 0-5.656s4.094-1.563 5.656 0l37.172 37.172 37.172-37.172c1.563-1.563 4.094-1.563 5.656 0s1.563 4.094 0 5.656l-40 40c-.781.781-1.805 1.172-2.828 1.172z"></path></g></svg></span>
                      <transition name="slide">
                        <div class="tree-menu-sub" v-show="activeMenu === 'sale'">
                        <ul>
                          <li><a href="#">Sale up to 70%</a></li>
                          <li><a href="#">Sale up to 50%</a></li>
                          <li><a href="#">Sale up to 30%</a></li>
                        </ul>
                      </div>
                      </transition>
                      
                    </li>

                    <!-- 3. ÁO NAM -->
                    <li class="tree-item" >
                      <a @click="toggleMenu('ao-nam')">
                        Áo nam
                      </a>
                      <span class="icon-control"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" x="0" y="0" viewBox="0 0 128 128"><g><path d="m64 88c-1.023 0-2.047-.391-2.828-1.172l-40-40c-1.563-1.563-1.563-4.094 0-5.656s4.094-1.563 5.656 0l37.172 37.172 37.172-37.172c1.563-1.563 4.094-1.563 5.656 0s1.563 4.094 0 5.656l-40 40c-.781.781-1.805 1.172-2.828 1.172z"></path></g></svg></span>
                      <transition name="slide">
                        <div class="tree-menu-sub" v-show="activeMenu === 'ao-nam'">
                          <ul>
                            <li><a @click="filterByType('ao-khoac')">Áo khoác</a></li>
                            <li><a @click="filterByType('ao-quan-ni')">Áo - quần nỉ</a></li>
                            <li><a @click="filterByType('ao-polo')">Áo polo</a></li>
                            <li><a @click="filterByType('ao-somi')">Áo sơ mi</a></li>
                            <li><a @click="filterByType('ao-thun')">Áo thun</a></li>
                            <li><a @click="filterByType('ao-blazer')">Áo blazer</a></li>
                            <li><a @click="filterByType('ao-len')">Áo len</a></li>
                          </ul>
                        </div>
                      </transition>
                      
                    </li>

                    <!-- 4. QUẦN NAM -->
                    <li class="tree-item">
                      <a @click="toggleMenu('quan-nam')">
                        Quần nam
                      </a>
                      <span class="icon-control"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" x="0" y="0" viewBox="0 0 128 128"><g><path d="m64 88c-1.023 0-2.047-.391-2.828-1.172l-40-40c-1.563-1.563-1.563-4.094 0-5.656s4.094-1.563 5.656 0l37.172 37.172 37.172-37.172c1.563-1.563 4.094-1.563 5.656 0s1.563 4.094 0 5.656l-40 40c-.781.781-1.805 1.172-2.828 1.172z"></path></g></svg></span>
                      <transition name="slide">
                        <div class="tree-menu-sub" v-show="activeMenu === 'quan-nam'">
                          <ul>
                            <li><a @click="filterByType('quan-kaki')">Quần dài kaki</a></li>
                            <li><a @click="filterByType('quan-au')">Quần âu</a></li>
                            <li><a @click="filterByType('quan-gio')">Quần gió</a></li>
                            <li><a @click="filterByType('quan-jeans')">Quần jeans</a></li>
                            <li><a @click="filterByType('quan-short')">Quần short</a></li>
                          </ul>
                        </div>
                      </transition>
                    </li>

                    <!-- 5. PHỤ KIỆN -->
                    <li class="tree-item">
                      <a @click="toggleMenu('phu-kien')">
                        Phụ kiện
                      </a>
                      <span class="icon-control"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" x="0" y="0" viewBox="0 0 128 128"><g><path d="m64 88c-1.023 0-2.047-.391-2.828-1.172l-40-40c-1.563-1.563-1.563-4.094 0-5.656s4.094-1.563 5.656 0l37.172 37.172 37.172-37.172c1.563-1.563 4.094-1.563 5.656 0s1.563 4.094 0 5.656l-40 40c-.781.781-1.805 1.172-2.828 1.172z"></path></g></svg></span>
                      <transition name="slide">
                        <div class="tree-menu-sub"  v-show="activeMenu === 'phu-kien'">
                          <ul>
                            <li><a @click="filterByType('that-lung')">Thắt lưng</a></li>
                          </ul>
                        </div>
                      </transition>
                      
                    </li>

                    <!-- 6. HỆ THỐNG CỬA HÀNG -->
                    <li class="tree-item">
                      <a>
                        Hệ thống cửa hàng
                      </a>
                    </li>

                  </ul>
                </div>
              </transition>
              
            </div>

            <!--Filter group 2-->
            <div class="filter_group">
              <div
                class="filter_group-subtitle"
                :class="{ closed: !openGroups.price }"
                @click="openGroups.price = !openGroups.price"
              >
                <span>Khoảng giá</span>
              </div>

              <transition name="slide">
                <div
                  class="filter_group-content"
                  v-show="openGroups.price"
                >
                  <div class="price-slider">
                    <input
                      type="range"
                      :min="PRICE_MIN"
                      :max="PRICE_MAX"
                      step="100000"
                      v-model.number="minPrice"
                      @input="handleMinPrice"
                      :style="rangeStyle"
                    />

                    <input
                      type="range"
                      :min="PRICE_MIN"
                      :max="PRICE_MAX"
                      step="100000"
                      v-model.number="maxPrice"
                      @input="handleMaxPrice"
                      :style="rangeStyle"
                    />

                    <div class="price-label">
                      {{ formatPrice(minPrice) }} – {{ formatPrice(maxPrice) }}
                    </div>
                  </div>

                </div>
              </transition>
            </div>

            <!--Filter group 3-->
            <div class="filter_group">
              <div
                class="filter_group-subtitle"
                :class="{ closed: !openGroups.size }"
                @click="openGroups.size = !openGroups.size"
              >
                <span>Size</span>
              </div>

              <transition name="slide">
                <div
                  class="filter_group-content size-group"
                  v-show="openGroups.size"
                >
                  <div
                    v-for="s in ['S','M','L','XL']"
                    :key="s"
                    class="size-box"
                    :class="{ active: selectedSizes.includes(s) }"
                    @click="toggleSize(s)"
                  >
                    {{ s }}
                  </div>
                </div>
              </transition>
            </div>

            <!-- bạn có thể thêm filter_group khác sau -->
          </div>

        </div>

        <!-- MAIN COLLECTION -->
        <div class="maincollection">
          <!-- TOOLBAR -->
          <div class="toolbar-products">
            <!-- LEFT -->
            <div class="head-title">
              <h1 class="title-category">
                {{ currentCategoryName }}
              </h1>
              <div class="product-count">
                {{ filteredProducts.length }} sản phẩm
              </div>
            </div>
            <!-- RIGHT -->
            <div class="product-sort">
              <label class="title">
                Sắp xếp theo
                <span class="text" @mouseenter="showSort = true" @mouseleave="showSort = false">
                  <span class="sortLabel">{{ sortLabel }}</span>
                  <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 128 128"><g><path d="m64 88c-1.023 0-2.047-.391-2.828-1.172l-40-40c-1.563-1.563-1.563-4.094 0-5.656s4.094-1.563 5.656 0l37.172 37.172 37.172-37.172c1.563-1.563 4.094-1.563 5.656 0s1.563 4.094 0 5.656l-40 40c-.781.781-1.805 1.172-2.828 1.172z"></path></g></svg></span>
                </span>
              </label>

              <ul
                class="sort-by-content"
                v-show="showSort"
                @mouseenter="showSort = true"
                @mouseleave="showSort = false"
              >
                <li
                  v-for="item in sortOptions"
                  :key="item.key"
                  @click="applySort(item)"
                >
                  <span>{{ item.label }}</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- PRODUCT LIST -->
          <div class="listProductFilter">
            <div class="listProductFilter">
              <ProductCard
                v-for="product in filteredProducts"
                :key="product.id"
                :product="product"
                @quickview="openQuickView"
                @add-cart="addToCart"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
    

  </section>
</template>

<script>
import { products } from "/src/data/products.js";
import ProductCard from "/src/components/ProductCard.vue";

export default {
  name: "Collections",
  components: {
    ProductCard,
  },
    data() {
      return {
        activeMenu: null,        // menu đang mở
        currentType: null,       // productType đang filter
        sortType: null,
        openGroups: {
          category: true,
          price: true,
          size: true,
        },
        minPrice: 0,
        maxPrice: 5000000,
        PRICE_MIN: 0,
        PRICE_MAX: 5000000,
        selectedSizes: [],
        showSort: false,
        sortType: "featured",
      };
    },

    computed: {
      filteredProducts() {
        let list = Object.values(products);
        if (this.currentType) {
          list = list.filter(
            p => p.productType === this.currentType
          );
        }
       
        // SORT
        switch (this.sortType) {
          case "price-asc":
            list.sort((a, b) => a.price - b.price);
            break;

          case "price-desc":
            list.sort((a, b) => b.price - a.price);
            break;

          case "name-asc":
            list.sort((a, b) => a.title.localeCompare(b.title));
            break;

          case "name-desc":
            list.sort((a, b) => b.title.localeCompare(a.title));
            break;

          case "newest":
            list.sort((a, b) => b.createdAt - a.createdAt);
            break;

          case "oldest":
            list.sort((a, b) => a.createdAt - b.createdAt);
            break;

          case "best-sale":
            list.sort((a, b) => (b.sold || 0) - (a.sold || 0));
            break;

          case "stock-desc":
            list.sort((a, b) => (b.stock || 0) - (a.stock || 0));
            break;
        }
        if (this.selectedSizes.length) {
          list = list.filter(
            p => p.price >= this.minPrice && p.price <= this.maxPrice
          );
        }
        return list;
      },
      currentCategoryName() {
        const map = {
          "ao-khoac": "Áo khoác",
          "ao-quan-ni": "Áo - quần nỉ",
          "ao-polo": "Áo polo",
          "ao-somi": "Áo sơ mi",
          "ao-thun": "Áo thun",
          "ao-blazer": "Áo blazer",
          "ao-len": "Áo len",
          "quan-kaki": "Quần kaki",
          "quan-au": "Quần âu",
          "quan-gio": "Quần gió",
          "quan-jeans": "Quần jeans",
          "quan-short": "Quần short",
          "that-lung": "Thắt lưng",
        };
        return this.currentType
          ? map[this.currentType] || "Sản phẩm"
          : "Tất cả sản phẩm";
      },
      sortOptions() {
        return [
          { key: "featured", label: "Sản phẩm nổi bật" },
          { key: "price-asc", label: "Giá: Tăng dần" },
          { key: "price-desc", label: "Giá: Giảm dần" },
          { key: "name-asc", label: "Tên: A-Z" },
          { key: "name-desc", label: "Tên: Z-A" },
          { key: "oldest", label: "Cũ nhất" },
          { key: "newest", label: "Mới nhất" },
          { key: "best-sale", label: "Bán chạy nhất" },
          { key: "stock-desc", label: "Tồn kho giảm dần" },
        ];
      },
      rangeStyle() {
        const min = this.PRICE_MIN;
        const max = this.PRICE_MAX;

        const left = ((this.minPrice - min) / (max - min)) * 100;
        const right = ((this.maxPrice - min) / (max - min)) * 100;

        return {
          background: `
            linear-gradient(
              to right,
              #999 ${left}%,
              #333 ${left}%,
              #333 ${right}%,
              #999 ${right}%
            )
          `,
        };
      },
      sortLabel() {
        const found = this.sortOptions.find(i => i.key === this.sortType);
        return found ? found.label : "Sản phẩm nổi bật";
      },
    },

    methods: {
      toggleMenu(menu) {
        this.activeMenu =
          this.activeMenu === menu ? null : menu;
      },

      filterByType(type) {
        this.currentType = type;
      },

      showAllProducts() {
        this.currentType = null;
        this.activeMenu = null;
      },

      sortBy(type) {
        this.sortType = type;
      },
      formatPrice(price) {
        if (price == null) return "";
        return price.toLocaleString("vi-VN") + "₫";
      },
      handleMinPrice() {
        if (this.minPrice > this.maxPrice - 100000) {
          this.minPrice = this.maxPrice - 100000;
        }
      },
      handleMaxPrice() {
        if (this.maxPrice < this.minPrice + 100000) {
          this.maxPrice = this.minPrice + 100000;
        }
      },
      toggleSize(size) {
        const i = this.selectedSizes.indexOf(size);
        if (i === -1) {
          this.selectedSizes.push(size);
        } else {
          this.selectedSizes.splice(i, 1);
        }
      },
      applySort(item) {
        this.sortType = item.key;
        this.showSort = false;
      },
    },
};
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
html,
body,
#app {
  min-height: 100%;
  font-family: "Quicksand", system-ui, sans-serif;
}
a ,h1 a, h2 a, h3 a, h4 a, h5 a, h6 a {
    color: black;
    text-decoration: none;
    font-family: "Quicksand", sans-serif;
}

/* Khối bao toàn site */
.page {
  display: flex;
  align-items: center;
}
/* Nội dung chính */
.content {
  display: flex;
  width: 100%;
  max-width: 1510px;   /* CỰC KỲ QUAN TRỌNG */
  padding-top: 100px;
  padding-left: 20px;
  padding-right: 20px;
  margin: 0 auto;
}
.sidebar {
  width: 25%;
}

.filter-head {
  width: 357px;
  height: 41px;
  font-weight: 600;
}

.filter-options {
  width: 100%;
  height: 100%;
}

.maincollection {
  width: 75%;
}

.toolbar-products {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.head-title {
  width: 280px;
  height: 26px;
  font-size: 20px;
  display: flex;
  align-items: center;

}
.filter_group {
  margin-bottom: 30px;
}
.filter_group-subtitle {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 10px;
  position: relative;
  cursor: pointer;
  padding-right: 24px;
}
.filter_group-subtitle::before {
  content: "−";
  position: absolute;
  right: 50px;
  top: 0;
  font-size: 20px;
  transition: transform 0.25s ease;
}

.filter_group-subtitle.closed::before {
  content: "+";
}
.listProductFilter {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.product-card {
  width: 257px;
  height: 411px;
}
.tree-menu {
  list-style: none;
}
.tree-item {
  margin-bottom: 10px;
}
.tree-item > a {
  padding: 10px 0;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  letter-spacing: 1px;
}

.tree-item > a:hover {
  color: #d30000;
}
.tree-item .icon-control svg {
  transform: rotate(0deg);
  transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.tree-item.open .icon-control svg {
  transform: rotate(-180deg);
}
.tree-menu-sub {
  padding-left: 16px;
}

.tree-menu-sub ul li a {
  display: block;
  padding: 6px 0;
  font-size: 14px;
  color: #555;
  cursor: pointer;
}

.tree-menu-sub ul li a:hover {
  color: #ff0000;
}
.slide-enter-from {
  max-height: 0;
  opacity: 0;
  transform: translateY(-6px);
}
.slide-enter-to {
  max-height: 500px;
  opacity: 1;
  transform: translateY(0);
}
.slide-enter-active {
  transition: all 1s ease;
}

.slide-leave-from {
  max-height: 500px;
  opacity: 1;
}
.slide-leave-to {
  max-height: 0;
  opacity: 0;
}
.slide-leave-active {
  transition: all 0.5s ease;
}
.size-group {
  display: flex;
  gap: 10px;
}

.size-box {
  width: 50px;
  height: 50px;
  border: 1px solid #ccc;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.size-box.active {
  border-color: #000;
  background: #000;
  color: #fff;
}
.price-slider {
  position: relative;
  height: 40px;
}

.price-slider input[type="range"] {
  position: absolute;
  width: 70%;
  height: 6px;
  appearance: none;
  background: transparent;
  pointer-events: none;
}

.price-slider input[type="range"]::-webkit-slider-thumb {
  appearance: none;
  width: 16px;
  height: 16px;
  background: #333;
  border-radius: 50%;
  cursor: pointer;
  pointer-events: all;
}
.price-label {
  padding-top: 50px;
  padding-left: 30px;
}


.title-category {
  padding-right: 15px;
  font-size: 20px;
  font-weight: 600;
}

.product-count {
  font-size: 14px;
  color: #666;
}
.product-sort {
  position: relative;
  width: 346px;
  height: 50px;
}

.product-sort .title {
  width: 346px;
  height: 50px;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.product-sort .text {
  width: 230px;
  height: 50px;
  display: flex;
  align-items: center;
  border: 1px solid #ccc;
}
.sort-by-content {
  position: absolute;
  top: 100%;
  right: 0;
  width: 230px;
  height: 370px;
  background: #fff;
  border: 1px solid #ddd;
  transform: translateY(10px);
  animation: slideUp 0.25s ease forwards;
}

@keyframes slideUp {
  to {
    transform: translateY(0);
  }
}
.sort-by-content {
  position: absolute;
  top: 100%;
  right: 0;
  width: 230px;
  height: 324px;
  background: #fff;
  border: 1px solid #ddd;
  transform: translateY(10px);
  animation: slideUp 0.25s ease forwards;
  z-index: 10;
}

@keyframes slideUp {
  to {
    transform: translateY(0);
  }
}
.sort-by-content li {
  padding: 10px 16px;
  cursor: pointer;
  position: relative;
}

.sort-by-content li::before {
  content: "✓";
  position: absolute;
  right: 8px;
  color: red;
  opacity: 0;
}

.sort-by-content li:hover::before {
  opacity: 1;
}
.sortLabel {
  margin-left: 15px;
}
.icon{
  margin-left: 60px;
}
</style>