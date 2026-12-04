function maskCard(cardNumber, maskChar = "X") {
  const cleanCard = String(cardNumber).trim();
  const maskSymbol = String(maskChar) || "X";

  if (cleanCard.length <= 10) {
    return cleanCard;
  }

  const firstSix = cleanCard.slice(0, 6);
  const lastFour = cleanCard.slice(-4);
  const middleLength = cleanCard.length - 10;
  const maskedMiddle = maskSymbol.repeat(middleLength);

  return `${firstSix}${maskedMiddle}${lastFour}`;
}

console.log(maskCard("4815154823541789"));     
console.log(maskCard("4815154823541789", "*")); 