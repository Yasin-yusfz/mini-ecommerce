<script setup>
import ProductCard from '@/components/ProductCard.vue';
import { useProductStore } from '@/stores/productstore';

const productStore = useProductStore();
const products = [productStore.products[0],productStore.products[4],productStore.products[6],productStore.products[9]];

</script>
<template>
    <section class="homePage-hero">
        <div class="container">
            <div class="hero-content">
                <h2>خریدی آسان و لذت بخش با MiniShop</h2>
                <p>فاصله شما و بهترین محصولات با کیفیت و قیمت مناسب فقط چند کلیک!</p>
                <RouterLink to="/products">
                    <p>مشاهده محصولات</p>
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
                            <path fill-rule="evenodd" clip-rule="evenodd"
                                d="M6.3508 12.7499L11.2096 17.4615L10.1654 18.5383L3.42264 11.9999L10.1654 5.46148L11.2096 6.53833L6.3508 11.2499L21 11.2499L21 12.7499L6.3508 12.7499Z"
                                fill="currentColor" />
                        </svg>
                    </span>
                </RouterLink>
            </div>
            <img src="../assets/images/homePageBanner.png" class="hero-img"></img>
        </div>
    </section>
    <section class="homePage-properties">
        <div class="container">
            <div class="property-boxes">
                <div class="property-box">
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M18.5 18C18.5 19.1046 17.6046 20 16.5 20C15.3954 20 14.5 19.1046 14.5 18M18.5 18C18.5 16.8954 17.6046 16 16.5 16C15.3954 16 14.5 16.8954 14.5 18M18.5 18H21.5M14.5 18H13.5M8.5 18C8.5 19.1046 7.60457 20 6.5 20C5.39543 20 4.5 19.1046 4.5 18M8.5 18C8.5 16.8954 7.60457 16 6.5 16C5.39543 16 4.5 16.8954 4.5 18M8.5 18H13.5M4.5 18C3.39543 18 2.5 17.1046 2.5 16V7.2C2.5 6.0799 2.5 5.51984 2.71799 5.09202C2.90973 4.71569 3.21569 4.40973 3.59202 4.21799C4.01984 4 4.5799 4 5.7 4H10.3C11.4201 4 11.9802 4 12.408 4.21799C12.7843 4.40973 13.0903 4.71569 13.282 5.09202C13.5 5.51984 13.5 6.0799 13.5 7.2V18M13.5 18V8H17.5L20.5 12M20.5 12V18M20.5 12H13.5"
                                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </span>
                    <div class="property-box__content">
                        <h3>ارسال سریع</h3>
                        <p>در کوتاه ترین زمان</p>
                    </div>
                </div>
                <div class="property-box">
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none">
                            <path fill-rule="evenodd" clip-rule="evenodd"
                                d="M8 16L4.35009 13.3929C2.24773 11.8912 1 9.46667 1 6.88306V3L8 0L15 3V6.88306C15 9.46667 13.7523 11.8912 11.6499 13.3929L8 16ZM12.2071 5.70711L10.7929 4.29289L7 8.08579L5.20711 6.29289L3.79289 7.70711L7 10.9142L12.2071 5.70711Z"
                                fill="currentColor" />
                        </svg>
                    </span>
                    <div class="property-box__content">
                        <h3>پرداخت امن</h3>
                        <p>با خیال راحت خرید کنید</p>
                    </div>
                </div>
                <div class="property-box">
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
                            <path fill-rule="evenodd" clip-rule="evenodd"
                                d="M14.581 19.4041C14.6645 19.9894 14.2606 20.5326 13.676 20.6211L12 20.9841C11.6307 21.1187 11.2169 21.0265 10.9398 20.7477C10.6627 20.469 10.5729 20.0546 10.7097 19.6861C10.8466 19.3176 11.1851 19.0623 11.577 19.0321L13.252 18.6701C13.8213 18.509 14.4142 18.8364 14.581 19.4041V19.4041Z"
                                stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path fill-rule="evenodd" clip-rule="evenodd"
                                d="M7 15.9919C5.89543 15.9919 5 15.0965 5 13.9919V10.9919C5 9.88737 5.89543 8.99194 7 8.99194C8.10457 8.99194 9 9.88737 9 10.9919V13.9919C9 15.0965 8.10457 15.9919 7 15.9919Z"
                                stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path fill-rule="evenodd" clip-rule="evenodd"
                                d="M17 15.9919C15.8954 15.9919 15 15.0965 15 13.9919V10.9919C15 9.88737 15.8954 8.99194 17 8.99194C18.1046 8.99194 19 9.88737 19 10.9919V13.9919C19 15.0965 18.1046 15.9919 17 15.9919Z"
                                stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path
                                d="M18.25 11C18.25 11.4142 18.5858 11.75 19 11.75C19.4142 11.75 19.75 11.4142 19.75 11H18.25ZM4.25 11C4.25 11.4142 4.58579 11.75 5 11.75C5.41421 11.75 5.75 11.4142 5.75 11H4.25ZM19.75 14.0023C19.7513 13.5881 19.4165 13.2513 19.0023 13.25C18.5881 13.2487 18.2513 13.5835 18.25 13.9977L19.75 14.0023ZM13.5113 19.8951C13.1071 19.9855 12.8527 20.3865 12.9431 20.7907C13.0335 21.1949 13.4345 21.4493 13.8387 21.3589L13.5113 19.8951ZM19.75 11V9H18.25V11H19.75ZM19.75 9C19.75 4.71979 16.2802 1.25 12 1.25V2.75C15.4518 2.75 18.25 5.54822 18.25 9H19.75ZM12 1.25C7.71979 1.25 4.25 4.71979 4.25 9H5.75C5.75 5.54822 8.54822 2.75 12 2.75V1.25ZM4.25 9V11H5.75V9H4.25ZM18.25 13.9977C18.2414 16.8289 16.2742 19.2771 13.5113 19.8951L13.8387 21.3589C17.2853 20.588 19.7393 17.534 19.75 14.0023L18.25 13.9977Z"
                                fill="currentColor" />
                        </svg>
                    </span>
                    <div class="property-box__content">
                        <h3>پشتیبانی 24 ساعته</h3>
                        <p>همیشه در کنارتان هستیم</p>
                    </div>
                </div>
                <div class="property-box">
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.0"
                            id="Layer_1" viewBox="0 0 64 64" enable-background="new 0 0 64 64" xml:space="preserve">
                            <g>
                                <path fill="currentColor"
                                    d="M54,22C54,9.869,44.131,0,32,0S10,9.869,10,22c0,6.816,3.117,12.92,8,16.958V62   c0,0.758,0.428,1.45,1.105,1.789C19.388,63.931,19.694,64,19.998,64c0.426,0,0.848-0.136,1.202-0.4L32,55.5l10.8,8.1   c0.354,0.265,0.775,0.4,1.2,0.4c0.305,0,0.611-0.069,0.895-0.211C45.572,63.45,46,62.758,46,62V38.958   C50.883,34.92,54,28.816,54,22z M20,62V40.425c0.645,0.421,1.312,0.809,2,1.161V60.5L20,62z M32,53l-8,6V42.487   C26.481,43.46,29.178,44,32,44s5.519-0.54,8-1.513V59L32,53z M44,62l-2-1.5V41.586c0.688-0.353,1.355-0.74,2-1.161V62z M32,42   c-11.028,0-20-8.972-20-20S20.972,2,32,2s20,8.972,20,20S43.028,42,32,42z" />
                                <path fill="currentColor"
                                    d="M32,4c-9.925,0-18,8.075-18,18s8.075,18,18,18s18-8.075,18-18S41.925,4,32,4z M32,38   c-8.822,0-16-7.178-16-16S23.178,6,32,6s16,7.178,16,16S40.822,38,32,38z" />
                                <path fill="currentColor"
                                    d="M39.147,19.361l-4.309-0.658l-1.936-4.123c-0.165-0.352-0.518-0.575-0.905-0.575s-0.74,0.224-0.905,0.575   l-1.936,4.123l-4.309,0.658c-0.37,0.057-0.678,0.315-0.797,0.671s-0.029,0.747,0.232,1.016l3.146,3.227l-0.745,4.564   c-0.062,0.378,0.099,0.758,0.411,0.979s0.725,0.243,1.061,0.058l3.841-2.124l3.841,2.124C35.99,29.959,36.157,30,36.323,30   c0.202,0,0.404-0.062,0.576-0.183c0.312-0.221,0.473-0.601,0.411-0.979l-0.745-4.564l3.146-3.227   c0.262-0.269,0.352-0.66,0.232-1.016S39.518,19.418,39.147,19.361z M34.781,23.239c-0.222,0.228-0.322,0.546-0.271,0.859   l0.495,3.029l-2.522-1.395c-0.151-0.083-0.317-0.125-0.484-0.125s-0.333,0.042-0.484,0.125l-2.522,1.395l0.495-3.029   c0.051-0.313-0.05-0.632-0.271-0.859l-2.141-2.194l2.913-0.445c0.329-0.05,0.612-0.261,0.754-0.563l1.257-2.678l1.257,2.678   c0.142,0.303,0.425,0.514,0.754,0.563l2.913,0.445L34.781,23.239z" />
                            </g>
                        </svg>
                    </span>
                    <div class="property-box__content">
                        <h3>تضمین کیفیت</h3>
                        <p>محصولات اورجینال و با کیفیت</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <section class="homePage-products">
        <div class="container">
            <div class="homePage-products__wrapper">
                <div class="homePage-products__title">
                    <h2>محصولات منتخب</h2>
                    <RouterLink class="products__title-btn" to="/products">
                        <p>مشاهده همه محصولات</p>
                        <span>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
                                <path fill-rule="evenodd" clip-rule="evenodd"
                                    d="M6.3508 12.7499L11.2096 17.4615L10.1654 18.5383L3.42264 11.9999L10.1654 5.46148L11.2096 6.53833L6.3508 11.2499L21 11.2499L21 12.7499L6.3508 12.7499Z"
                                    fill="currentColor" />
                            </svg>
                        </span>
                    </RouterLink>
                </div>
                <div class="homePage-productCards">
                    <ProductCard v-for="item in products" :key="item.id" :product="item" />
                </div>
            </div>
        </div>
    </section>
</template>
<style scoped>
/* ============================= hero section ======================================== */
.container {
    display: flex;
    align-items: center;
}

.homePage-hero {
    width: 100%;
    background: linear-gradient(to left, #eaf1ff, #f8f8ff, #ffffff, #ffffff);
}

.hero-content {
    width: 50%;
}

.hero-content h2 {
    font-size: 3.5rem;
    font-family: "Vazir-mtn-bold";
}

.hero-content p {
    font-size: 1.6rem;
    font-weight: 600;
    color: #656565;
    margin-top: 2rem;
}

.hero-content a {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background-color: #256eb3;
    color: #ffffff;
    padding: 1rem 2rem;
    border-radius: 2.5rem;
    margin-top: 2rem;
    width: fit-content;
}

.hero-content a span {
    width: 2rem;
}

.hero-content a p {
    color: #ffffff;
    margin-top: 0;
    font-size: 1.4rem;
    font-weight: 500;
}

.hero-img {
    width: 50%;
}

/*=============================== proprties section =============================*/

.homePage-properties {
    margin-top: 1.5rem;
    margin-bottom: 2.5rem;
}

.property-boxes {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.property-box {
    display: flex;
    align-items: center;
    gap: 1rem;
    background-color: #F2F4FA;
    border-radius: 2rem;
    padding: 1rem 2rem;
    flex-basis: 22%;
}

.property-box span {
    display: block;
    width: 5rem;
    height: 5rem;
    padding: 0.7rem;
    border-radius: 50%;
    background-color: #DDE9FD;
    color: #256eb3;
}

.property-box__content {}

.property-box__content h3 {
    font-size: 1.4rem;
    color: #3b3b3b;
    font-weight: 600;
}

.property-box__content p {
    font-size: 1.2rem;
    color: #656565;
}

/*======================= homePage products ============================ */
.homePage-products {}

.homePage-products__wrapper {
    width: 100%;
    margin-bottom: 3rem;
}

.homePage-products__title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 3rem;
}

.homePage-products__title h2 {
    font-size: 2rem;
    font-weight: 600;
    padding-bottom: 1rem;
    border-bottom: 0.3rem solid #256eb3;
}


.products__title-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background-color: #256eb3;
    color: #ffffff;
    padding: 1rem 2rem;
    border-radius: 2.5rem;
    font-size: 1.4rem;
}

.products__title-btn span {
    width: 2rem;
}

.homePage-productCards {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.productWrapper {
    flex-basis: 24%;
}
</style>