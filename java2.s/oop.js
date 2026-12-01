function User(userName,logIn,isLoggedIn){
    this.userName = userName;
    this.logIn = logIn;
    this.isLoggedIn = isLoggedIn

    return this
}

const userOne=user("khushi",8,true)
const userTwo=user("chai",11,flase)
console.log(userTwo)