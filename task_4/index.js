// 1. Исходные данные
const coffees = ['Latte', 'Cappuccino', 'Americano']; 
const prices = [1.5, 1, 2];

// 2. Создаем новый массив цен и уведомляем о новой стоимости каждого вида кофе
const updatedPrices = prices.map((item) => 1.5 * item);
coffees.forEach((item,index) => {
    alert(`Кофе ${item} сейчас стоит ${updatedPrices[index]} евро`);
});
