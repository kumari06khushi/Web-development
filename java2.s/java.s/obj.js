//singleton
//object.create

// object literals
 const mySym=Symbol("key1")

const jsUser={
    name:"khushi",
    [mySym]: "mykey1",
    age:18,
    location: "bhaglpur",
    email: "khushi@gmail.com",
    isLoggedIn: "false",
    lastLoginDay: ["monday","sunday"]
}
console.log(jsUser.email) //use this in regular print
//console.log(jsUser["email"])
//.log(jsUser[mySym])
jsUser.email="khushi@chatgpt.com"
//Object.freeze(jsUser)
jsUser.email="khush@soft@gmail.com"
//console.log(jsUser)

jsUser.greeting=function(){
console.log("hello js users")
}
jsUser.greetingtwo=function(){
    console.log(`Helllo js user,${this.name}`);

}
console.log(jsUser.greeting());
console.log(jsUser.greetingtwo());
