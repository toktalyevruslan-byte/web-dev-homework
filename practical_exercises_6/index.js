function myReverse(str) {
  const text = String(str);
  let reversed = "";

  for (let i = text.length - 1; i >= 0; i--) {
    reversed = reversed + text[i];
  }

  return reversed;
}

console.log(myReverse("123456789"));