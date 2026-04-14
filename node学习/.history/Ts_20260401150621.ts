interface Person{
    name:string;
    age:number;
    sex:string;
}
let person:Person={
    name:"张三",
    age:18,
    sex:"男"
}
for(let key in person){
    console.log(person[key as keyof Person]]);
}