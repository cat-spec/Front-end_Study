function fetchData(callback) {
    console.log("开始请求数据...");
    setTimeout(() => {
        const data = { name: '张三', age: 25 };
        callback(data);
    }, 1000);
}
let data=10;

const fun=()=>data;
console.log(fun());

fetchData(function(data) {
    console.log(data);
});
