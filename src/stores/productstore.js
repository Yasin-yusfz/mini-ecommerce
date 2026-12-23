import { defineStore } from "pinia";
import products from "@/data/products";

export const useProductStore = defineStore('product',{
    state: ()=>({
        products:products
    })
})