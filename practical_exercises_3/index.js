let numbers = ["46782346", "45781218", "79874568", "12157845", "36151845", "41250895", "41201961"];

count = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i][0] == "4") {
        count = count + 1;
    }
}

console.log(`Карт VISA ${count} из ${numbers.length}.`);