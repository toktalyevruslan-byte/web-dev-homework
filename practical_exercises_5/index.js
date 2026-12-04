function getRange(start, end, step = 1) {
  const result = [];

  if (step === 0 || Number.isNaN(step)) {
    return result;
  }

  if (step > 0) {
    for (let current = start; current <= end; current += step) {
      result.push(current);
    }
  } else {
    for (let current = start; current >= end; current += step) {
      result.push(current);
    }
  }

  return result;
}

console.log(getRange(1, 10));      
console.log(getRange(10, 30, 5));  
console.log(getRange(10, 1, -2));  