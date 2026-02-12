let arr=[5,4,8,6,9];
console.log(arr.length);
console.log(arr[25])
arr[25]="Swapnil"
console.log(arr.length)
arr=[5,8,7,6,9];

// add one element at the end of the array
console.log(arr);

// remove last element of array
arr.pop();
console.log(arr)

// add element 
arr.shift();
console.log(arr);
arr=[5,4,7,6,9];
//at add or remove elements at any place of array
 
let arr1=[5,4,7,6,9];
arr.splice(1,3,1,2,3,4,5,6,7)
console.log(arr1);
// let str="easy to Javascript"
// str.split("").reverse().joint("")
console.log("Eassy to show easy");

let arr3=[3,4,5,2,1,9,6,7,1];
arr.forEach(function (ele,ind)
{
        console.log(ele*ele)
})

let str="javascript is so easy "
arr=str.split()

let arr4,sum=0;

arr4=[1,3,4,7];
arr4.forEach(function (e,i)
{
    sum =sum +e;
})
console.log(sum);

