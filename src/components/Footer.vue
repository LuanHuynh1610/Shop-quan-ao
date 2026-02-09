<template>
  <footer class="mainFooter">
    <div class="footer-container">
      <div class="widget-footer">
        <h2 class="widget-footer__title">
          Shop quần áo Vue
        </h2>

        <div class="widget-footer__content">
          <p style="margin-bottom: 15px;">Hệ thống thời trang hàng đầu Việt Nam, hướng tới phong cách hiện đại và trẻ trung.</p>

          <a href="https://www.facebook.com/" class ="social-icon">
            <img src="../assets/icons/facebook-svgrepo-com.svg" >
          </a>
          <a href="https://x.com/" class ="social-icon">
            <img src="../assets/icons/twitter-svgrepo-com.svg">
          </a>
          <a href="https://www.instagram.com/" class ="social-icon">
            <img src="../assets/icons/instagram-svgrepo-com.svg">
          </a>
          <a href="https://www.tiktok.com/" class ="social-icon">
            <img src="../assets/icons/tiktok-svgrepo-com.svg">
          </a>
          <a href="https://www.youtube.com/" class ="social-icon">
            <img src="../assets/icons/youtube-svgrepo-com.svg">
          </a>
          
          <div class="footer-payment">
            <div class="payment-title"><b>Phương thức thanh toán</b></div>
            <img src="https://theme.hstatic.net/200000690725/1001078549/14/payment_1_img.png?v=1047" alt="Phương thức thanh toán" />
            <img src="https://theme.hstatic.net/200000690725/1001078549/14/payment_2_img.png?v=1047" alt="Phương thức thanh toán" />
            <img src="https://theme.hstatic.net/200000690725/1001078549/14/payment_3_img.png?v=1047" alt="Phương thức thanh toán" />
            <img src="https://theme.hstatic.net/200000690725/1001078549/14/payment_4_img.png?v=1047" alt="Phương thức thanh toán" />
            <img src="https://theme.hstatic.net/200000690725/1001078549/14/payment_5_img.png?v=1047" alt="Phương thức thanh toán" />
            <img src="https://theme.hstatic.net/200000690725/1001078549/14/payment_6_img.png?v=1047" alt="Phương thức thanh toán" />
          </div>

        </div>
      </div>
      <div class="widget-footer">
        <h2 class="widget-footer__title">
          Thông tin liên hệ
        </h2>

        <div class="widget-footer__content">
          <ul>
            <li class="contact-1"><b>Địa chỉ:</b> Đại học Văn Lang</li>
            <li class="contact-1"><b>Điện thoại:</b> 0975519925</li>
            <li class="contact-1"><b>Fax:</b> 0975519925</li>
            <li class="contact-1"><b>Email:</b> hongluan03@gmail.com</li>
          </ul>

          <div class="footer-payment">
            <div class="payment-title"><b>Phương thức vận chuyển</b></div>
            <img src="https://theme.hstatic.net/200000690725/1001078549/14/shipment_1_img.png?v=1047" alt="Phương thức vận chuyển" />
            <img src="https://theme.hstatic.net/200000690725/1001078549/14/payment_2_img.png?v=1047" alt="Phương thức vận chuyển" />
            <img src="https://theme.hstatic.net/200000690725/1001078549/14/payment_3_img.png?v=1047" alt="Phương thức vận chuyển" />
            <img src="https://theme.hstatic.net/200000690725/1001078549/14/payment_4_img.png?v=1047" alt="Phương thức vận chuyển" />
          </div>
        </div>
      </div>
      <div class="widget-footer">
        <h2 class="widget-footer__title">
          Nhóm liên kết
        </h2>

        <div class="widget-footer__content" style="padding-left: 20px;">
            <ul class="footerNav-link">
                <li class="item">
                    <a href="/search" title="Search">Search</a>
                </li>
                <li class="item">
                    <a href="/pages/about-us" title="About Us">About Us</a>
                </li>
                <li class="item">
                    <a href="/pages/return-policy" title="Return-policy">Return-policy</a>
                </li>
                <li class="item">
                    <a href="/pages/privacy-policy" title="Privacy-policy">Privacy-policy</a>
                </li>
                <li class="item">
                    <a href="/pages/service-terms" title="Recruitment">Recruitment</a>
                </li>
                <li class="item">
                    <a href="/pages/contact-us" title="Contact">Contact</a>
                </li>
            </ul>
        </div>
      </div>
      <div class="widget-footer">
        <h2 class="widget-footer__title">
          Đăng ký nhận tin
        </h2>

        <div class="widget-footer__content">
          Để cập nhật những sản phẩm mới, nhận thông tin ưu đãi đặc biệt và thông tin giảm giá khác.
          <form class="subscribe-form">
  <div class="input-wrapper">
    <img
      src="/src/assets/icons/email-1-svgrepo-com.svg"
      class="email-icon"
      alt="email icon"
    />

    <input
      type="email"
      placeholder="Nhập email của bạn"
      class="email-input"
    />
  </div>

  <button type="submit" class="btn-subscribe">
    Đăng ký
  </button>
</form>

        </div>

      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "Footer",
};
</script>

<style scoped>
/* FOOTER ROOT */
.mainFooter {
  width: 1510px;
  height: 550px;
  margin: 0 auto;
  margin-top: 100px;
}

/* CONTAINER */
.footer-container {
  width: 100%;
  height: 100%;
  background: #f5f5f5;
  display: flex;
}

/* WIDGET */
.widget-footer {
  width: 381px;
  height: 500px;
  padding: 75px 15px 52px 35px;
  border-right: 1px solid #dedede;
  box-sizing: border-box;
}

/* bỏ border phải widget cuối */
.widget-footer:last-child {
  border-right: none;
}

/* TITLE */
.widget-footer__title {
  width: 329px;
  height: 48px;
  font-weight: 700;
  font-size: 18px;
  color: #d60000;
}

/* CONTENT */
.widget-footer__content {
  width: 329px;
  height: 326px;
  padding: 0px 0px 20px;
  font-size: 14px;
  color: #333;
}

ul, li {
    list-style-type: none;
    margin: 0 0 8px;
}
a {
    text-decoration: none;
    color: #000000;
}
.footerNav-link li {
    list-style-type: disc;
}

.social-icon {
  display: inline-flex;
  width: 32px;
  height: 32px;

  align-items: center;
  justify-content: center;

  background-color: transparent;
  border: 1px solid #000;
  border-radius: 4px;

  margin-right: 8px;
  margin-bottom: 8px;

  transition: 0.4s;
}


.social-icon img {
    width: 15px;

}

.footer-payment {
  margin: 15px 0;
}

.payment-title{
  font-size: 16px;
  margin-bottom: 10px;
}
.footer-payment img{
  margin: 0 8px 8px 0;
}
/* FORM */
.subscribe-form {
  display: flex;
  align-items: center;
  margin-top: 15px;
}

/* INPUT WRAPPER */
.input-wrapper {
  position: relative;
}

/* ICON EMAIL */
.email-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);

  width: 18px;
  height: 18px;
  pointer-events: none; /* không chặn click input */
}

/* INPUT */
.email-input {
  width: 220px;
  height: 35px;

  padding-left: 36px; /* chừa chỗ cho icon */
  padding-right: 10px;

  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
}

/* BUTTON */
.btn-subscribe {
  width: 80px;
  height: 35px;

  background-color: #d60000;
  color: #fff;
  border: none;
  border-radius: 4px;

  margin-left: 8px;
  cursor: pointer;
}

</style>
