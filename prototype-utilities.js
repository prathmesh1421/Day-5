Array.prototype.myMap = function(callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i));
  }

  return result;
};

String.prototype.reverse = function() {
  return this.split("").reverse().join("");
};


Object.prototype.keysCount = function() {
  return Object.keys(this).length;
};

// Usage

const arr = [3,2,1];
console.log(arr.myMap(x => x * 3));

// [9, 6, 3]

const str = "hello";
console.log(str.reverse()); 
// "olleh"

const obj = { a: 1, b: 2 };
console.log(obj.keysCount()); 
// 2