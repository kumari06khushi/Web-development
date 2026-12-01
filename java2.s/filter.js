const myNums=[1,2,3,4,5,6,8,9,10]
    const newNums= myNums
    .map((num)=> num*10)  
    .map((num)=>num+1) 
    .filter((num)=>num>=40)  
    //console.log(newNums)


    //use in shoping bill//
const myNum=[1,2,3,4,5]
//     const totalNum=myNum.reduce(function(acc,currval){// console.log(`acc:${acc} and currval:${currval}`);
//         return acc=currval
// },0)

//   const totalNum=myNum.reduce((acc,currval) => acc+currval,0)
// console.log(totalNum)

const shoping=[
  { 
    itemName: 'tv',
    price: 22000
  },
   { 
    itemName: 'phone',
    price: 12000
  },
   { 
    itemName: 'ac',
    price: 42000
  },
   { 
    itemName: 'iron',
    price: 2000
  }
] 
const totalPay=shoping.reduce(( acc,item)=> acc+item.price,0 )  
console.log(totalPay);