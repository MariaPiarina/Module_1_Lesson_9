// 1. Создаем функцию
const getSumOfSequence = number => {
    array = []

    for (let i = 1; i <= number; i++) {
        array.push(i);
    }
    let result = array[0] + array[array.length-1]; // или = 1 + number
    return result;
}

// --------------------------------------------------
// 2. Работа по алгоритму
// --------------------------------------------------
console.log(getSumOfSequence(5));
console.log(getSumOfSequence(10));