let a = [1, [2, [3, 4], 5], 6];
let b = [];

a.forEach((num0) => {
  if (Array.isArray(num0)) {
    num0.forEach((num1) => {
      if (Array.isArray(num1)) {
        num1.forEach((num2) => {
          b.push(num2);
        });
      } else {
        b.push(num1);
      }
    });
  } else {
    b.push(num0);
  }
});
console.log(a);
console.log(b);
