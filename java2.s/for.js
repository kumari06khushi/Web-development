const myObject={
  js:"javascript",
  cpp:"c++ ", 
  swift:"swift by apple"
}
for (const key in myObject) {
   // console.log(`${key} shortcut for ${myObject[key]}`);
    }


    const arry=["js","rb","py","java"]
    for (const key in arry) {
//console.log(arry[key]);
    }
    //MAP do not itrrate in forin loop//

    const code=["js","rb","py","java"]
     code.forEach(function( val){
//console.log(val);
    })
    code.forEach((item,index,arr)=>{
        // console.log(item,index,arr)      //foreach by arrow function
    })

    const myCode=[
        {langName: "c++",
            langFile:"cpp"
        },
        {langName: "python",
            langFile:"pyt"
        },
         {langName: "javascript",
            langFile:"js"
        }
    ]
    myCode.forEach((item)=>{
//console.log(item.langName);
    })
    const myNums=[1,2,3,4,5,6,7]
    const newNums=myNums.filter((num)=> { return 
        num >4
    });
//console.log(newNums)
    

const books=[ 
    {
title: 'book one',name:'friction',publish: 1980,edition: 2005
},
{
title: 'book two',name:'non-friction',publish: 1982,edition: 2006
},
{
title: 'book three',name:'friction',publish: 1989,edition: 2007
},
{
title: 'book four',name:'history',publish: 1987,edition: 2004
},{
title: 'book five',name:'non-friction',publish: 1980,edition: 2004
}
];
 let newBook = books.filter((bk)=> bk.name==='non-friction');
 
  newBook = books.filter((bk)=> bk.publish >=1983)
console.log(newBook)
