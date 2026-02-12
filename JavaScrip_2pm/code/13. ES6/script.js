// function sum(a,b,c)
// {
//     console.log(a+b,c)
// }
// sum(5,4,6,8,9,7)/

let a1= [5,4,6,9] , a2=[2,4,5];
let a3= [...a1, ...a2];
console.log(a3)

class User
{
    uername;email; pwd;age;
    constructor(a,b,c,d)
    {
        this.uwername=a;
        this.email=b;
        this.pwd=c;
        this.age=d;
    }
    doSomething()
    {

    }
}
let u1=new User("something","a@a.com",142514,25)
console.log(u1.age)

