// setTimeout(function()
// {
//     console.log("hi")
// },5000)
// console.log("bye");
let t=1
const p =new Promise((resolve,reject) =>
{
    setTimeout(resolve("clothes are washed"),2000)
})

let a1=Promise.resolve(5);
let a2=Promise.resolve(6);
let a3=Promise.resolve(7);

Promise.all([a1,a2,a3])
.then((res) => console.log(res))
.catch((err) => console.log(err));

// {
//     name: "swapnil"
//     age: 23
// }