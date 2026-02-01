///// PRACTICE TASK /////
// TASK 1 //
function gun (a, b, c, d) {
  return  a * b * c * d;
}

console.log(gun(3, 4, 7, 12));



// TASK 2 //
function number (x) {
  if (x % 2 === 1) {
    return x * 2;
  } else {
    return x / 2;
  }
}

console.log(number(500));


// TASK 3 //
function make_avg (arrays) {
  let sum = 0;
  for (let array of arrays) {
    sum += array;
  }
  let average = sum / arrays.length;
  return 'Average = ' + average.toFixed(2);
}

const nums = [542, 37, 68, 93, 674, 333];
console.log(make_avg(nums));


// TASK 4 //
function count_zero (zeros) {
  let totalZero = 0;
  for (let i = 0; i < zeros.length; i++) {
    if (zeros[i] === '0') {
      totalZero++;
    }
  }
  return 'Total Zero: ' + totalZero;
}

const zeros = '10100001001010111100010001'
console.log(count_zero(zeros));


// TASK 5 //
function odd_even (x) {
  if (x % 2 === 0) {
    return 'Even';
  }
  else {
    return 'Odd';
  }
}

console.log(odd_even(1281));




///// EXTRA PRACTICE /////
// PRACTICE 1 //
function greeting (L) {
  return ('Hi ' + L);
}

console.log(greeting('Sraboni'));



// PRACTICE 2 //
function resultCheck (marks) {
  if (marks >= 60) {
    return 'Pass';
  } else {
    return 'Fail';
  }
}

console.log(resultCheck(60));


// PRACTICE 3 //
function totalBill (price, quantity) {
  return price * quantity;
}

console.log(totalBill(500, 4));


// PRACTICE 4 //
function sum (arrays) {
  let sum = 0;
  
  for (let array of arrays) {
    sum += array;
  }
  return sum;
}

const arr = [1, 2, 3, 4, 5];
console.log(sum(arr));


// PRACTICE 5 //
function evenCount (numbers) {
  let count = 0;
  for (let number of numbers) {
    if (number % 2 === 0) {
      count++;
    }
  }
  return 'even- ' + count;
}

const numbers = [20, 37, 54, 68, 91];
console.log(evenCount(numbers));


// PRACTICE 6 //
function cashWithdraw (balance, withdraw) {
  if (balance >= withdraw) {
    console.log('Withdraw Successful.');
    return 'Remaining balance: ' + (balance - withdraw);
  } else {
    return 'Insufficient balance';
  }
}

console.log(cashWithdraw(12000, 7000));


// PRACTICE 7 //
function discount (price) {
  if (price >= 1000) {
    let discounted = price - (price * 10 / 100);
    return 'Price: ' + discounted + '/-';
  } else {
    return 'Price: ' + price + '/-';
  }
}

console.log(discount(1000));


// PRACTICE 8 //
function maxNum (a, b, c) {
  return 'Max Number: ' + Math.max(a, b, c);
}

console.log(maxNum(12, 7, 56));


// PRACTICE 9 //
function revString (string) {
  let stringArrs = string.split('');
  let rev_string = '';

  for (let stringArr of stringArrs) {
    rev_string = stringArr + rev_string;
  }
  return 'Reverse String: ' + rev_string;
}

const string = 'JavaScript';
console.log(revString(string));