(function chai(){
console.log(`happy`)  //name iife
})();

(()=>{
console.log(`happy one`) ;
})();

( (name)=>{
console.log(`happy two${name}`); //simple iife
})(`khushi`)