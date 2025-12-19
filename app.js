function maxNumber(arr) {
  let max1 = -Infinity;
  let max2 = -Infinity;

  for (let num of arr) {
    if (num > max1) {
      max2 = max1;
      max1 = num;
    } else if (num > max2) {
      max2 = num;
    }
  }

  return [max1, max2];
}

// console.log(maxNumber([1, 3, 4, 6]));

function print10(nums) {
  let arr = [];
  for (let i = 0; i <= nums; i++) {
    arr.push(i);
  }

  return arr;
}

// console.log(print10(10));

function printFucntion(num) {
  for (let i = 1; i <= 10; i++) {
    console.log(i);
  }
}

// printFucntion(10);

function duplicateremove(arr) {
  let newarr = [];

  for (let num of arr) {
    if (!newarr.includes(num)) {
      newarr.push(num);
    }
  }

  return newarr;
}

// console.log(duplicateremove([1, 2, 1, 2, 3, 4, 4, 5, 6, 7]));

// countVowels traking
function countVowels(str) {
  let result = 0;
  const vowels = "aeiouAEIOU";
  const splitText = str.split("");

  for (let num of splitText) {
    if (vowels.includes(num)) result++;
  }

  return result;
}

// console.log(countVowels("hello "));

// get event number
function getEventNum(arr) {
  return arr.filter((num) => num % 2 === 0);
}

// console.log(getEventNum([1, 3, 4, 3, 5, 6, 8]));
