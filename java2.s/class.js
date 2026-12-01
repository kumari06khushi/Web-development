// class user{
//     constructor(username,email,pass){
//       this.username=username, 
//       this.email=email,
//       this.pass=pass 
//     }
//     encryptPassword(){
//         return `${this.pass}abc`
//     }
//     changeUsername(){
//         return `${this.username.toUpperCase()}`
//     }

// }
// const chai = new user("chai","chai@gmail","123")
// console.log(chai.encryptPassword())
// console.log(chai.changeUsername())

//behind the scene

function user(username,email,password){
    this.username=username,
    this.email=email,
    this.password=password
}
user.prototype.encryptPassword=function(){
    return `${this.password}abc`
}


const tea=new user("chai","chai@gmail","123")
console.log(tea.encryptPassword())

class user{
    constructor(username){
        this.username=username
    }
    logMe(){
        console.log(`USERNAME is ${this.username}`)
    }
}
class Teacher extends user{
    constructor(username,email,password){
        super(username)
        this.email=email
        this.password=password
    }
}