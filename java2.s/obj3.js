const course = {
courseName:"js in hindi",
price: "999",
courseInsct:"hitesh"
}
const {courseInsct} = course
//console.log(courseInsct);

// function //
function sayName(){
    console.log("k");
  console.log("h");
  console.log("u");
 console.log("s");
  console.log("h");
   console.log("i");
}
//sayName()
//function addNum(num1,num2){
    //console.log(num1+num2);

//addNum(3,6)

function addNum(num1,num2){
    let result =num1+num2
    return result
   // console.log(num1+num2);
}
const result = addNum(3,8)
//console.log("Result:",result)
function nameMsg(username) {
   // return `${username} just log in`   
} 
//console.log(nameMsg("khushi"))
//.log(nameMsg())

function price(...num1) {  //...num1 is rest oprater
return num1
}
//console.log(price(190,400,49))

const users={
username: "khushi",
price: 190
}

function handle(anyobj){
//console.log(`usename is ${anyobj.username} and price is ${anyobj.price}`)
}
handle(users) 