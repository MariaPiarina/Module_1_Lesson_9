// 1. Исходные данные
const coffees = ['Latte', 'Cappuccino', 'Americano'];

while (true) {
    // 2. Запрашиваем название и проверяяем есть ли такой вид в исходном массиве
    let coffeeName = prompt('Поиск кофе по названию:');

    let findedIndex = coffees.findIndex(item => item.toLowerCase() === coffeeName.toLowerCase());

    // 3. Выводим сообщение
    if (findedIndex !== -1) {
        let coffee = coffees[findedIndex];
        let number = findedIndex + 1;
        message = `Держите ваш любимый кофе ${coffee}. Он ${number}-й по популярности в нашей кофейне.`;
    }
    else {
        message = 'К сожалению, такого вида кофе нет в наличии.';
    }

    alert(message);
}