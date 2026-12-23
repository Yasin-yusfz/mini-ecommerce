<template>
    <div class="headerContainer">
        <div class="container">
            <div class="headerContainer-right">
                <div class="headerTitle">
                    <h1>MiniShop</h1>
                    <img src="../assets/images/ShoppingBag.png" alt="لوگوی فروشگاه">
                </div>
                <nav class="headerNav">
                    <RouterLink to="/">خانه</RouterLink>
                    <RouterLink to="/products">محصولات</RouterLink>
                </nav>
            </div>
            <RouterLink to="/cart" class="headerCartWrapper">
                <div class="headerCartSvg">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M6.29977 5H21L19 12H7.37671M20 16H8L6 3H3M9 20C9 20.5523 8.55228 21 8 21C7.44772 21 7 20.5523 7 20C7 19.4477 7.44772 19 8 19C8.55228 19 9 19.4477 9 20ZM20 20C20 20.5523 19.5523 21 19 21C18.4477 21 18 20.5523 18 20C18 19.4477 18.4477 19 19 19C19.5523 19 20 19.4477 20 20Z"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </div>
                <span>
                    <p>12</p>
                </span>
            </RouterLink>
        </div>
    </div>
</template>
<style scoped>
.container {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.headerContainer {
    position: fixed;
    top: 0;
    right: 0;
    left: 0;
    width: 100%;
    background-color: #fff;
    border-bottom: 0.15rem solid #eeeeee;
    padding: 1.5rem 0;
}

.headerContainer-right {
    display: flex;
    align-items: center;
    gap: 3rem;
}

.headerTitle {
    display: flex;
    align-items: center;
}

.headerTitle img {
    width: 5rem;
}

.headerTitle h1 {
    font-family: 'Vazir-mtn-bold';
    font-size: 3rem;
}


.headerNav {
    display: flex;
    align-items: center;
    gap: 1rem;
    font-size: 1.6rem;
    font-weight: 600;
}

.headerNav .router-link-exact-active {
    color: #256eb3;
}

.headerNav a:hover{
    color: #256eb3;
}

.headerCartWrapper {
    color: #256eb3;
    display: flex;
    align-items: center;
    border-radius: 10rem;
    padding: 0.7rem;
    position: relative;
}

.headerCartWrapper span {
    color: #fff;
    font-size: 1.4rem;
    position: absolute;
    top: 0px;
    right: -3px;
    background-color: #ff1c1c;
    border-radius: 50%;
    width: 2rem;
    height: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.headerCartSvg {
    width: 3rem;
}
</style>