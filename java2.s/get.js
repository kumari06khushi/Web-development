 //class get and set  //
 
 class user{
     constructor(email,password){
       this.email=email;
       this.password=password 
}
get password(){
    return this._password.toUpperCase()
}
set password(value){
    this._password=value
}}
const khushi=new user("khushi@com","abc")
console.log(khushi.password)


///function get and set //

function user(email,password){
       this.email=email;
       this.password=password 


Object.defineProperty(this,'email',{
  get: function(){
    return this._email.toUpperCase()
},
 set: function(value){
    this._email=value
} 
})
const chai=new user("chai@com","mno")
console.log(chai.password)
}