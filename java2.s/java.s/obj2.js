
// const tinderUser = new object()
const tinderUser={}
//console.log(tinderUser)

tinderUser.id="123"
tinderUser.name ="khushi"
tinderUser.isLoggIn =false
//console.log(tinderUser)

const regularUser={
email: "khushi@gmail,com",
fullname: {
    username:{
        firstname:"khushi",
        lastname:"kumari"
    }
}
}
//console.log(regularUser)
//console.log(regularUser.fullname.username)

const object1={1:"a",2:"b"}
const object2={3:"a",4:"b"}

//const obj3={obj1,obj2}
const object3=Object.assign(object1,object2)
console.log=(object3)