 const userEmail="name@gmail.com"
 if(userEmail){
    // console.log("got user mail");
} else{
     //console.log("do't have email");
}

//falsy values
//false,0,-0,BigInt 0n,"",null,undifined,NaN

//Truthy value
// "0","false"," ",[],{},function(){}
const empObj={}
if(Object.keys(empObj).length===0){
    //console.log("object is empty");
}

//nullish coalescing operator (??): null undefined

let val1;
//val1 = 5??10
val1 = null ?? 10??15   //first value asign
//console.log(val1);


//terniary operator

condition ? true:false
const icePrice=100
//icePrice >=80? console.log("less than 80"):console.log("more than 80")  

//**** * while loop/
