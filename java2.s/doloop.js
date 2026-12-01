  i=0
while (i<10) {
    //console.log(`valur of element ${i}`);
    i=i+2;
}


let score =10
do {
    // console.log(`value of score ${score}`) //first do work then check condition
        score++
} while(score<=6)

  //****forof*****//

  const arr=[1,2,3,4,5]
  for (const element of arr) { //offor loop
    //console.log(element);
  }
  const greeting="hello world"
  for (const greet of greeting) {
    //console.log(`each char is ${greet}`)

    //for revision must run this loop  
  }
  //MAP//

  const map=new Map()
  map.set('IN',"India")
  map.set('US',"united states of america")
  map.set('Fr',"france")

  //console.log(map);
for (const [key,value] of map) {
  //console.log(key,':-',value)
}

//object +++++++++++++//
const myObject={
  game1:"nfc",
  gamw2:" pubg"
}
for (const [key,value] of myObject) {
  // console.log(key,':-',value) //here error is important
}

