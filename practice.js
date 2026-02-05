// let b = 0;
// const a = 1;
// console.log(b);
// console.log(b2);

// const p1 = {
//     name:""
// }

// var b2 = 0;

// const f = (a,b)=>{
//     return a+b;
// }

// const f2 = a => a+90;
// console.log(f2(2));
// console.log(f(1,2));


function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}



const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    try {
      resolve(fibonacci(400));
    } catch (e) {
      reject("Calculation failed");
    }
  }, 2000);
});


promise
  .then(result => console.log(result))
  .catch(error => console.log(error));

console.log("Hi");

// git config --global user.email "jawwadm0000@gmail.com"
// git config --global user.name "silent-kid"
