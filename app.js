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

// sum array
function arraySum(arr) {
  return arr.reduce((acc, num) => acc + num, 0);
}

// console.log(arraySum([10, 20]));

function maxtownumber(arr) {
  const shorted = [...arr].sort((a, b) => b - a);
  const result = [shorted[1], shorted[0]];
  return result;
}

// console.log(maxtownumber([11, 55, 23, 22, 44]));

function problemtow(arr) {
  let infinity1 = arr[0];
  let result = 0;
  for (num of arr) {
    if (num > infinity1) {
      result = num;
    }
  }

  // console.log(result);
}
// problemtow([22, 4, 22, 55, 44]);

function demoo(arr) {
  let big = -Infinity;
  let small = -Infinity;

  for (num of arr) {
    if (num > big) {
      small = big;
      big = num;
    } else if (num > small) {
      small = num;
    }
  }

  return [big, small];
}

// console.log(demoo([2, 3, 4, 5, 66, 44]));

function problemfive(str) {
  return str.split("").reverse().join("");
}

// console.log(problemfive("hello"));

function problemsix(arr) {
  const result = arr.reduce((acc, num) => acc + num, 0);
  return result;
}

// console.log(problemsix([2, 3]));
function problemseven(str) {
  const vowels = "aeiouAEIOU";
  let count = 0;

  const seperateStr = str.split("");
  for (cha of seperateStr) {
    if (vowels.includes(cha)) {
      count++;
    }
  }

  return count;
}

// console.log(problemseven("hello world"));

// for barisal
// print 10 number using loop

let numArray = [2, 4, 9, 5, 10];

const findBigNumberinarray = (arr) => {
  let biginfinity = -Infinity;
  let smallinfinity = -Infinity;

  for (let num of arr) {
    if (num > biginfinity) {
      smallinfinity = biginfinity;
      biginfinity = num;
    } else if (num > smallinfinity) {
      smallinfinity = num;
    }
  }

  return [biginfinity, smallinfinity];
};

// console.log(findBigNumberinarray(numArray));

function barisal1(str) {
  const vowels = "aeionAEIOU";
  let result = 0;
  let splitText = str.split("");
  for (let letter of splitText) {
    if (vowels.includes(letter)) {
      result++;
    }
  }
  return result;
}

console.log(barisal1("hellooo world"));
