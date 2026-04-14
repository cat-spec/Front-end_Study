// 定义数组
const arr = [1, 2, 3, 4, 5];
console.log('原始数组:', arr);

// 1. forEach 方法
console.log('\n1. forEach 遍历:');
arr.forEach((element, index) => {
    console.log(`索引 ${index}: ${element}`);
});

// 2. for 循环
console.log('\n2. for 循环遍历:');
for (let i = 0; i < arr.length; i++) {
    console.log(`索引 ${i}: ${arr[i]}`);
}

// 3. for...of 循环
console.log('\n3. for...of 遍历:');
for (const element of arr) {
    console.log(element);
}

// 4. for...in 循环（通常用于对象，这里演示数组索引）
console.log('\n4. for...in 遍历:');
for (const index in arr) {
    console.log(`索引 ${index}: ${arr[index]}`);
}

// 5. map 方法（返回新数组）
console.log('\n5. map 方法:');
const mappedArr = arr.map((element, index) => {
    return element * 2;
});
console.log('原数组:', arr);
console.log('新数组:', mappedArr);

// 6. filter 方法（返回符合条件的新数组）
console.log('\n6. filter 方法:');
const filteredArr = arr.filter(element => {
    return element > 2;
});
console.log('原数组:', arr);
console.log('过滤后的数组:', filteredArr);

// 7. reduce 方法（累加）
console.log('\n7. reduce 方法:');
const sum = arr.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
}, 0);
console.log('数组总和:', sum);

// 8. some 方法（检查是否有符合条件的元素）
console.log('\n8. some 方法:');
const hasEven = arr.some(element => {
    return element % 2 === 0;
});
console.log('数组是否包含偶数:', hasEven);

// 9. every 方法（检查是否所有元素都符合条件）
console.log('\n9. every 方法:');
const allPositive = arr.every(element => {
    return element > 0;
});
console.log('数组是否所有元素都是正数:', allPositive);

// 10. find 方法（查找第一个符合条件的元素）
console.log('\n10. find 方法:');
const firstEven = arr.find(element => {
    return element % 2 === 0;
});
console.log('第一个偶数:', firstEven);

// 11. findIndex 方法（查找第一个符合条件的元素索引）
console.log('\n11. findIndex 方法:');
const firstEvenIndex = arr.findIndex(element => {
    return element % 2 === 0;
});
console.log('第一个偶数的索引:', firstEvenIndex);

// 12. while 循环
console.log('\n12. while 循环:');
let i = 0;
while (i < arr.length) {
    console.log(`索引 ${i}: ${arr[i]}`);
    i++;
}

// 13. do...while 循环
console.log('\n13. do...while 循环:');
let j = 0;
do {
    console.log(`索引 ${j}: ${arr[j]}`);
    j++;
} while (j < arr.length);