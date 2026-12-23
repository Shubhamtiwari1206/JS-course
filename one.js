// ++++++++++++++++++++++++++++++++++++++++ variables +++++++++++++++++++++++++++++++++++++++

// updates and rediclare values in let,const ,var

// let amount=5000;
// let updateAmount=amount+500;
// console.log(amount);   //we update the value but rediclare
// console.log(updateAmount);


// const name="pol";
// name="eddy"            //we can't rediclare and update the value 
//  console.log(name);


// var name= "pol";
// console.log(name);
//                           // we can update and rediclare the value 
// var name="eddy";
// console.log(name);


// Scoping 

// {
//     let table =90;
//     console.log(table);      //block scoping in let and const
// }
// console.log(table);

// {
//     var table =90;
//     console.log(table);      //global scoping in var 
// }
// console.log(table);


//   +++++++++++++++++++++++++++++++++++++++++++ Data Types +++++++++++++++++++++++++++++++++++++++

// premitive data types 

// string
// let container="hello world"
// console.log(container)

// number
// let container=45
// console.log(container)

// boolean
// let container = false
// console.log(container);

// null
// let container=null;
// console.log(container);

// undefined
// let container;
// console.log(container);

// symbol
// let container=Symbol("name")
// console.log(container);

// BigInt
// let container=4579846;
// console.log(container);


// non-primitive data type(refrence)

// array(heterogenous)
// let students =["pawan","ravi","rohan"];
// console.log(students);

// Object
// let student1={
//     name:"Ravi",
//     roll_no:34,
//     location:"dwarka mor",
//     isloggedIn:true
// }
// let student2={
//     name:"pawan",
//     roll_no:42,
//     location:"najafgarh",
//     isloggedIn:false
// }
// console.log([student1,student2])
// console.log([student1.name,student2.name])


// Update the object

// let employee ={
//     name:"shubham",
//     age:20,
//     role:"forntend developer",
//     department:"tech",
//     teamMates:['rahul','rohan','aryan'],
//     place:'delhi'
// };

//  console.log(employee);

// employee.age=35;
// employee.role="full stack developer";

// console.log(employee);


// Update the array

// let fruits =['mango','apple','banana','grapes','oranges'];

// fruits[2]='pineapple';

// console.log(fruits);
// console.log(fruits[2]);


// spread opreator 

// IN object

// let user1={
//     name:"Pawan",
//     age:20,
//     address:'jai vihar'
// };

// let user2={...user1}
// user2.name='shubham'

// console.log('user1-->',user1);
// console.log('user2-->',user2);

// IN array

let arr1=[2,6,99,4,true,'hello'];

let arr2=[...arr1]
arr2[2]=100;

console.log(arr1);
console.log(arr2);
