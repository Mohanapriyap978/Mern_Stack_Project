// console.log("Hello World");
// var a;     // redeclare and reassign
// a=10;
// a="Mohanapriya";
// console.log(a);

// let b;     // reassign but cannot redeclare as let b;
// b=20;
// console.log(b);

// const c=30;     // cannot be reassigned & redeclared 
// console.log(c);
// b=20;
// console.log(b);

// const c=30;
// console.log(c);
  
// var a=10;
// var b='10';
// console.log(a+b);
// console.log(a==b);// only checks the value
// console.log(a===b);// checks the value with datatype

// var mark=10;
// var name="Mohanapriya";
// var present=true;
// var bigNumber=123456789n;
// var sym=Symbol('h1');
// var a;
// var b=null;
// console.log(typeof mark);
// console.log(typeof name);
// console.log(typeof present);
// console.log(typeof bigNumber);
// console.log(typeof sym);
// console.log(typeof a);
// console.log(typeof b);

//blocks and functions
// var mark = 10;
// var name = 'maha';     // single and double quotes string are possible
// var present = true;
// var bigInt = 123456789n;
// var sym = Symbol('h1');
// var a ;
// var b = null;

// console.log(typeof mark);
// console.log(typeof name);
// console.log(typeof present);
// console.log(typeof bigInt);
// console.log(typeof sym);
// console.log(typeof a);
// console.log(typeof b);

//NON PRIMITIVE
//ARRAY

// var arr =[1,2,3,4];
// console.log(arr);
// console.log(typeof arr);

// //Object

// var obj = {
//     name : "maha",
//     dept : "ECE"
// }

// console.log(obj);

//Conditional Statement

// var flag = false;
// if(flag)
// {
//     var a ; // it will automatically declared like a global var 
//     //let b =20;  //block scoped variable we can't redeclare so it won't work
//     //const c =10; //block scoped variable we can't redeclare or reinitialize so it won't work

//     console.log("if condition");
// }
// console.log(b);

// //String literals
// //if - else
// var num =1;
// if(num%2===0){
//     console.log(${num} is a even number);//(num + " is a even number");
// }
// else{
//     console.log(${num} is a odd number);//(num + "is a odd number");
// }

//else-if

// var mark = 98;

// if(mark>=90)
// {
//     console.log("O grade");
// }
// else if(mark>=70)
// {
//     console.log("A grade");
// }
// else if(mark>=50)
// {
//     console.log("B grade");
// }
// else if(mark>=35)
// {
//     console.log("Pass");
// }
// else {
//     console.log("fail");
// }

//Function
//Non Parameterized function
// function add(){
//   console.log(10+20);  
// }
// add();

// Parameterized function

// let add=( a , b)=>{
//     console.log(a+b);
    
// }
// add(10,30);

// var sub = () => {
//     console.log(10-20);
// }
// sub();

//Switch Concept
// var day =2;
// switch(day)
// {
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("enter a valid day");
// }
// //Map

// var arr=[1,2,3,4,5];

// var arr1=arr.map((n)=>n*2);
// console.log(arr1);

// //Filter

// var even = arr1.filter((n)=>(n%2===0));
// console.log(even);

// //reduce
// var sum = arr.reduce((tot,n)=>tot+=n,0);//initial value and var and element should be declared and also the function if the initial value is not initialized it would be taken as zero
// console.log(sum);

// var evensum = arr.filter(n=>n%2===0).reduce((tot,n)=>tot+n,0);
// console.log(evensum);

// var evensum = arr.map((n)=>n*2).filter(n=>n%2===0).reduce((tot,n)=>tot+n);//default is 0
// console.log(evensum);

//Spread operator

// var arr = [1,2,6,7,8,9];
// var newarr = [...arr,3,4,5];
// console.log(newarr);

// //
// var arr = [{name:"maha",mark:98},{name:"madhu",mark:99}];
// console.log(arr);
// var newarr = [...arr,{name:"kishore",mark:100},{name:"karthika",mark:100}]
// console.log(newarr);

// //Destruturing in array  - Usage for example in profile page we can view the details of our own registeration we want to destruture it and then we display the details 
// var [m1,m2,m3,m4,m5]=[91,92,93,94,95];

// console.log(m1);
// console.log(m2);
// console.log(m3);
// console.log(m4);
// console.log(m5);

// //object Destructuring
// var {name,emailid,phoneno,mark,present}=[{name:"maha",emailid:"maha@123",phoneno:"253489348",mark:99,present:true}];
// console.log(name);
// console.log(emailid);
// console.log(phoneno);
// console.log(mark);
// console.log(present);

// var arr = [1,2,3,4,5];
// for (let ind in arr)
// {
//     console.log(ind);
// }
// for (let ind in arr)
// {
//     console.log(arr[ind]);
// }
// for (let val of arr)                    // only for arrays
// {
//     console.log(val);
// }

// var obj={name:"maha",emailid:"maha@123",phoneno:"253489348",mark:99,present:true};

// for (let key in obj)
// {
//     console.log(key + " : " + obj[key]);
// }

//callback 

// const result =(message)=>{
//     console.log(message);
// }

// const add =(a,b,result)=>{
//     result(a+b);
// }

// c=add(20,30,result);

// //synchronous -> line by line execution && asynchronous -> it doesn't wait for whole line execution
// //promises -> success or rejection message with respective to the condition

// const promise = new Promise((reject,resolve)=>{
//     setTimeout(()=>{
//         var success=false;
//         if(success)
//         {
//             return resolve("API Works");
//         }
//         else{
//             return reject("Fetch Failed");
//         }
//     },3000)
// })



// //setTimeOut function
// setTimeout(()=>{
//     console.log("Hello Everyone")
// },5000)

// promise.then((message)=>console.log(message))
// .catch((err)=>console.log(err));

// const getData = ()=>{
//     return fetch("https://jsonplaceholder.typicode.com/posts");
// };
// getData().then((res)=>res.json())
//         .then((data)=>console.log(data))
//         .catch((err)=>console.log(err));

// use await keyword it is applicable only for async

// const getData = async()=>{
//     setTimeout(async()=>{
//     try{
//     const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//     const data  = await res.json();
//     console.log(data);
// }
//     catch(err)
//     {
//         console.log(err);
//     }
// },5000) 
// };

// getData();