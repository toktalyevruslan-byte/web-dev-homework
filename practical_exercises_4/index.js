const userCard = prompt("Введите тип вашей карты:");
let litersOFgasoline = Number(prompt("Введите количество литров бензина:"));


if (userCard === "Серебряная" || userCard === "silver") {
  litersOFgasoline = litersOFgasoline * 0.5;
} else if (userCard === "Золотая" || userCard === "gold") {
  litersOFgasoline = litersOFgasoline * 0.75;
} else if (userCard === "Платиновая" || userCard === "platinum") {
  litersOFgasoline = litersOFgasoline * 1;
}

if (litersOfGasoline <= 0) {
  console.log("Введите корректное количество литров.");
} else if (userCard === null) {
  console.log("Неверный тип карты.");
} else {
  console.log(`Вам начислено: ${points} баллов`);
}