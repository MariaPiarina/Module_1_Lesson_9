const clientsEstimations = []; // массив для оценок клиентов
const possibleEstimations = [...Array(10).keys()].map(item => item + 1); // массив допустимых оценок

function askClientToGiveEstimation() {
    const estimation = Number(prompt(`Как вы оцениваете нашу кофейню от 1 до 10?`));
    if (possibleEstimations.includes(estimation)){
        clientsEstimations.push(Number(estimation));
    }
}

// 1. Формируем массив с оценками клиентов
for (let i = 0; i < 5; i++) {
    askClientToGiveEstimation();
}

// 2. Подготовим аналитику оценок
const goodEstimations = clientsEstimations.filter(item => item > 5).length;
const notGoodEstimations = clientsEstimations.filter(item => item <= 5).length;

// 3. Выведем статистику
alert(`Всего положительных оценок: ${goodEstimations}; Всего отрицательных оценок: ${notGoodEstimations}`);