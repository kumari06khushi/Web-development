//array ,objects,functions
const heros=["shaktiman","naagraj","dogo"];
let myObj={
    name:"khushi",
    age:20,
}
const myFunction =function(){
    console.log("hello world");
}
console.log(typeof myFunction);

//+++++++++++++
// stack (primitive) ,Heap (non-primitive)
let myYoutubename="khushidotcom"
let anothername = myYoutubename
anothername ="chaiorcode"
console.log(myYoutubename);
console.log(anothername)

let useOne ={
    email:"user2googlr.com",
    upi:"user@ybl"
}
let userTwo = useOne
     userTwo.email="khushi@google.com"
console.log(useOne.email);
console.log(userTwo.email);

