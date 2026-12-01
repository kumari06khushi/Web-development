let a=300 //global scope
 
if(true){
    let a=10
    // console.log("ineer",a) //block s cope
}
//console.log(a);

function one(){
    const usename ="khushi"

    function two(){
const website ="youtube"
//console.log(usename)
    }
    //console.log(website)
    two()
}
one()

//if condition
if(true){
    const usename="khushi"
    if(usename==="khushi"){
        const website="youtube"
        //console.log(usename+website);
    }
    //console.log(website)
} 
//console.log(usename);


//******* *intresting ******
  
 console.log(addone(5))

function addone(num){
    return num+1
}
//addtwo(5)
const addtwo =function(num){
return num+2
}