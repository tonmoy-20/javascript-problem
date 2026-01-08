// Problem 1
function reverseString() {
  let str = revInput.value;
  let result = "";
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  revOutput.innerText = result;
}

// Problem 2
function countVowels() {
  let str = vowelInput.value;
  let vowels = "aeiou";
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i].toLowerCase())) {
      count++;
    }
  }
  vowelOutput.innerText = count;
}

// Problem 3
function checkPalindrome() {
  let str = palInput.value;
  let rev = "";
  for (let i = str.length - 1; i >= 0; i--) {
    rev += str[i];
  }
  palOutput.innerText = str === rev;
}

// Problem 4
function findMax() {
  let arr = maxInput.value.split(",");
  let max = Number(arr[0]);
  for (let i = 1; i < arr.length; i++) {
    if (Number(arr[i]) > max) {
      max = Number(arr[i]);
    }
  }
  maxOutput.innerText = max;
}

// Problem 5
function removeDuplicates() {
  let arr = dupInput.value.split(",");
  let unique = [];
  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }
  dupOutput.innerText = unique.join(", ");
}

// Problem 6
function sumArray() {
  let arr = sumInput.value.split(",");
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += Number(arr[i]);
  }
  sumOutput.innerText = sum;
}

// Problem 7
function findEven() {
  let arr = evenInput.value.split(",");
  let even = [];
  for (let i = 0; i < arr.length; i++) {
    if (Number(arr[i]) % 2 === 0) {
      even.push(arr[i]);
    }
  }
  evenOutput.innerText = even.join(", ");
}

// Problem 8
function capitalizeWords() {
  let words = capInput.value.split(" ");
  let result = [];
  for (let i = 0; i < words.length; i++) {
    result.push(words[i][0].toUpperCase() + words[i].slice(1));
  }
  capOutput.innerText = result.join(" ");
}

// Problem 9
function factorial() {
  let num = Number(factInput.value);
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  factOutput.innerText = result;
}

// Problem 10
function pingPong() {
  let output = "";
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      output += "PingPong, ";
    } else if (i % 3 === 0) {
      output += "Ping, ";
    } else if (i % 5 === 0) {
      output += "Pong, ";
    } else {
      output += i + ", ";
    }
  }
  pingOutput.innerText = output;
}
