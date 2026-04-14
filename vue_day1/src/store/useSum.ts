import { defineStore } from "pinia";

export const useSumStore=defineStore('sum',{
    state:()=>{
        return {sum:0};
    },
    actions:{
        add(){
            this.sum++
        }
    }
})
