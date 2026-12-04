let userNumber = Number(prompt("Введите число от 2 до 10:"));
let result = "";

for (let i = 1; i <= 10; i++) {
  let sum = userNumber * i;

  if (i < 10) {
    result = result + userNumber + " × " + i + " = " + sum + ", ";
  } else {
    result = result + userNumber + " × " + i + " = " + sum + ".";
  }
}

console.log(result);