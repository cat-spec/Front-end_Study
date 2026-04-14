import { createRouter, createWebHashHistory } from 'vue-router'
import Dog from '@/page/Dog.vue'
import Cat from '@/page/Cat.vue'


const routes=[
    {name:"dog",path:"/dog/:id",component:Dog,props:true},
    {path:"/cat",component:Cat},
    {path:"/",redirect:"/dog"}
]

const router=createRouter({
    history:createWebHashHistory(),
    routes
})
export default router
