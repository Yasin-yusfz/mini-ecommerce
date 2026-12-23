<script setup>

const props = defineProps({
    product: {
        type: Object,
        reqired: true
    }
})

</script>
<template>
    <RouterLink :to="{ name: 'product', params: { id: props.product.id } }" class="productWrapper">
        <section class="product-content">
            <div class="product-content__text">
                <h3>{{ props.product.title }}</h3>
                <div class="productRating">
                    <span>{{ props.product.rating }}</span>
                    <div class="productRating-svg">
                        <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.0"
                            id="Layer_1" viewBox="0 0 64 64" enable-background="new 0 0 64 64" xml:space="preserve">
                            <path fill="#FEB80F"
                                d="M63.893,24.277c-0.238-0.711-0.854-1.229-1.595-1.343l-19.674-3.006L33.809,1.15  C33.479,0.448,32.773,0,31.998,0s-1.48,0.448-1.811,1.15l-8.815,18.778L1.698,22.935c-0.741,0.113-1.356,0.632-1.595,1.343  c-0.238,0.71-0.059,1.494,0.465,2.031l14.294,14.657L11.484,61.67c-0.124,0.756,0.195,1.517,0.822,1.957  c0.344,0.243,0.747,0.366,1.151,0.366c0.332,0,0.666-0.084,0.968-0.25l17.572-9.719l17.572,9.719c0.302,0.166,0.636,0.25,0.968,0.25  c0.404,0,0.808-0.123,1.151-0.366c0.627-0.44,0.946-1.201,0.822-1.957l-3.378-20.704l14.294-14.657  C63.951,25.771,64.131,24.987,63.893,24.277z" />
                        </svg>
                    </div>
                </div>
                <div class="product-price">
                    <span>{{ props.product.price.toLocaleString() }}</span>
                    <p>تومان</p>
                </div>
            </div>
            <img :src="props.product.image" :alt="props.product.title">
        </section>
        <button>
            <div class="productBtn-svg">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
                    <path
                        d="M6.29977 5H21L19 12H7.37671M20 16H8L6 3H3M9 20C9 20.5523 8.55228 21 8 21C7.44772 21 7 20.5523 7 20C7 19.4477 7.44772 19 8 19C8.55228 19 9 19.4477 9 20ZM20 20C20 20.5523 19.5523 21 19 21C18.4477 21 18 20.5523 18 20C18 19.4477 18.4477 19 19 19C19.5523 19 20 19.4477 20 20Z"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            </div>
            <p>افزودن به سبد خرید</p>
        </button>
    </RouterLink>
</template>
<style scoped>
.productWrapper {
    border: 0.1rem solid #eeeeee;
    width: 30rem;
    height: 20rem;
    border-radius: 2rem;
    padding: 2rem 2rem;
}

.productWrapper button {
    display: flex;
    gap: 0.3rem;
    align-items: center;
    color: #ffffff;
    font-size: 1.2rem;
    background-color: #256eb3;
    margin: 0 auto;
    padding: 0.7rem 1.4rem;
    border-radius: 1rem;
    margin-top: 2rem;
}

.product-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 10rem;
}

.product-content img {
    width: 10rem;
}

.product-content__text {}

.product-content__text h3 {
    font-size: 1.6rem;
    margin-bottom: 0.7rem;
}

.productRating {
    display: flex;
    align-items: center;
    margin-bottom: 0.7rem;
}

.productRating-svg {
    width: 1rem;
}

.product-price {
    display: flex;
    align-items: center;
    gap: 0.3rem;
    color: #1c5a94;
    font-size: 1.4rem;
}

.product-price p {
    font-size: 1.2rem;
}

.productBtn-svg {
    width: 2rem;
}
</style>