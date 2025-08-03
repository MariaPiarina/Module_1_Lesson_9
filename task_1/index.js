// 1. Создаем функции
const giveParcel = function(array) {
    /*
    для выдачи посылки и удаления клиента из начала массива
    */
   let name = array.shift();
   alert(`${name} получил(а) посылку. В очереди осталось ${array.length} человек.`)
}

const leaveQueueWithoutParcel = function(array) {
    /*
    для удаления клиента, который не получил посылку из конца списка
    */
   let name = array.pop();
   alert(`${name} не получил(а) посылку и ушел(ла) из очереди`)
}

// --------------------------------------------------
// 2. Работа по алгоритму
// --------------------------------------------------

const peopleWaiting = ['Кристина', 'Олег', 'Кирилл', 'Мария', 'Светлана', 'Артем', 'Глеб'];

giveParcel(peopleWaiting);
giveParcel(peopleWaiting);
giveParcel(peopleWaiting);
while (peopleWaiting.length > 0) {
    leaveQueueWithoutParcel(peopleWaiting);
}