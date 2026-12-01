// function multipleBy5(num){
//     return num*5
    
// }
//  multipleBy5.power=2
//  console.log(multipleBy5(5))
//  console.log( multipleBy5.power)
//  console.log( multipleBy5.prototype)

//  function createUser(userName,score){
//     this.userName=userName
//     this.score=score
//  }

//  createUser.prototype.increment=function(){
//     this.score++
//     console.log(`increase ${this.score}`)
//  }
//  createUser.prototype.printMe=function(){
//     console.log(`price is ${this.score}`)
//  }

//  const chai =   new createUser("chai" ,25)
//  const tea = createUser("tea",250)

// // chai.printMe()
// chai.increment()


// let myHero=["thor","spider"]

// let heroPower = {
// thor: "hammer",
// spider: "sling",

// getSpiderPower:function(){
//    console.log(`spider power is ${this.spider}`)
// }
// }

// Object.prototype.khushi=function(){
//    console.log(`khushi is present in all object`)
// }

// heroPower.khushi()

// //inheritance

// const user ={
//    name:"chai",
//    email:"code@.com"
// }

// const Teacher ={
//    makeVideo:true
// }

// const teachingSupport={
//    isAvailable: flase
// }

// const TASupport ={
//    assigment:'js',
//    fullTime:true,
//    __proto__:teachingSupport
// }
// teacher.__proto__=user

// //modern syntax
// Object.setPrototypeOf(teachingSupport, Teacher)
// let anotherUsername="chaiAurcode   "
// String.prototype.trueLenght=function(){
//    console.log(`${this}`)
//    console.log(`true lenght is:${this.trim().length}`)

// }
// anotherUsername.trueLenght()
// "khushi".trueLenght()
// "IceTea".trueLenght()






//   call   //
function setUsername(Username){
   //complex db call
   this.Username=Username
}

function createUser(Username,email,pass){
   setUsername.call(this,Username)
   this.email=email
   this.pass=pass
}

const chai=new createUser("chai","chai@.com","123")
console.log(chai)