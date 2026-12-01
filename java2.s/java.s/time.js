let myDate=new Date()
//console.log(myDate.toString());
//console.log(myDate.toDateString())
//console.log(myDate.toLocaleString());
//console.log(myDate.toJSON())

let myCreatedDate =new Date (2024, 3 ,16)
//console.log(myCreatedDate.toLocaleDateString())

let myTimeStamp=Date.now()
//console.log(Math.floor(Date.now()/1000))
//console.log(Date.now())
//console.log(myDate.getDay())

// `${newDate.getDay()}and the time
newDate.toLocalString('default',{ weekday: "long"})
console.log(myCreatedDate.toLocalString('default',{ weekday: "long"} ))