// const user = {
//     userName:"khushi",
//     logIn:8,
//     signIn:true,

//     getUserDetails:function(){
//       //  console.log("got user datails from database")
//       // console.log('username:${this.username')
//       console.log(this)
//     }
// }
// console.log(user.userName)
// console.log(user.getUserDetails)
// console.log(this)



function user(username,logIn,isLoggedIn){
    this.username = username;
    this.logIn = logIn;
    this.isLoggedIn = isLoggedIn

    return this
}

const userOne=user("khushi",8,true)
console.log(userOne)