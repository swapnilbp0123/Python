// write a function 'gret' which prints "Hello World" in console
console.log(x)
function greet ()
{
    console.log("Hello World");
}
greet()

// write a function which accept name and prints " Hello World name" in console
function greetWithName(name)
{
console.log(`Hello World, ${name}`)

}

greetWithName("Swapnil");
 var x=12;
 
// write a js function add that accept two values and prints their sum
function add (a=3,b=10)
{
    console.log(a+b);
    

}
add(4,5);
add(4);
add();

add(5);
add();
add(5,3);
add(1,2,5);
add(11,33)
add(99+99)


// write a function that print sshort of given sentence like "world health organization", output be "WHO"
function Abbr (str)
{
    let words=str.split('');
    let s=''
    for (let i of words)
{
    s=s+i.charAt(0)
}
console.log(s);
}
Abbr("Word Health Organization")

// write a function to print multiplication of two numbers a d accept two numbers as parameters

/*let a=+prompt("enter first valid number")
let b=+prompt("Enter second vslid number")
MediaQueryList(a,b);
function mul (p=2, q=5)
{
    console.log(p*q)
    
}
mul(3) */


// write a function that returns substrction of two numbers
function sub (a,b)
{
    return a-b;
}
let res=sub(5,4);
console.log(res);


let y=function sum(a,b)
{
    return a-b;
}
    console.log(y(10,12))
    let y1=(a,b) =>{
        return a-b;
    }
console.log(y(5,3))

// convebert below function into function expression and arrow 
function square (n)
{
    return n*n;
} 

console.log(square(5));
console.log(square(8));
console.log(square(19));

// arrow function
let s2=(n) =>n*n
console.log(s2(5))
console.log(s2(20))

function cube(n)
{
    console.log(n*n*n);
}
function calculator (a)
{
    a(5)
}
calculator(cube); // calculator=>highter order function 

function mad()
{
    console.log("I'am mad")
}
function bad()
    {
        console.log("I am bad")
    }
function happy()
{
    console.log("I'am happy")
}
    function display(a,b,c)
    {
        a();
        b();
        c();
    }
    display(mad, bad,happy)
    
/*function MinLogic (a)
    {
        console.log((a+b+c)/3)
    }
function subLogic (x)
    {
        x(1,2,3)
    }
function MainLogic (a)
    {
        a(avg)
    }
    MainLogic(subLogic);

(function display() {
            let pwd="kfddf9idfss2s"
            console.log(pwd)
    })()*/

function Outer ()
{
    let x3=5;
    return function inner()
    {
        x3++;
        console.log(x3)
    }
} 
let res1 = Outer();
res1();           
res1(); 

  




