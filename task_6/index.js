// 1. Исходные данные
const numbers = [10, 4, 100, -5, 54, 2];

// 2. Считаем сумму кубов массива
// 2.1 Первый способ через for
let sum = 0;
for (let i = 0; i < numbers.length; i++){
    sum += numbers[i] ** 3;
}
console.log('Первый способ через for: ', sum);

// 2.2 Второй способ через for...of
sum = 0;
for (item of numbers){
    sum += item ** 3;
}
console.log('Второй способ через for...of: ', sum);

// 2.3 Третий способ через forEach()
sum = 0;
numbers.forEach(item => sum += item ** 3);
console.log('Третий способ через forEach(): ', sum);

// 2.4 Четвертый способ через reduce()
sum = numbers.reduce((sum, item) => sum + item ** 3, 0);
console.log('Четвертый способ через reduce(): ', sum);