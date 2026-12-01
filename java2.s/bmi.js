const form=document.querySelector('form')
form.addEventListener('submit',function(e){
    e.preventDefault();
    const height=parseInt(document.querySelector('#height').value);
     const weight=parseInt(document.querySelector('#weight').value);
      const results=document.querySelector('#results');
      const value=document.querySelector('#value');

      if(height===''||height<0 ||isNaN(height))
        {
    results.innerHTML=`please give a valid height ${height}`
      }
       else if(weight===''||weight<0 ||isNaN(weight)){
    results.innerHTML=`please give a valid weight ${weight}`
      }
      else{
        const bmi=(weight/((height*height)/10000)).toFixed(2);
      //show result
     //results.innerHTML= `<span> Yuor BMI is = ${bmi}</span>`;
      const temp= parseFloat(bmi);
      

      if(temp<=18.6){
        value.innerHTML= `<span> Your BMI is = ${bmi}</span>`;
       results.innerHTML=`<span> Under weight </span>`;
       // console.log("under weight")
      }
       else if(temp>=18.6 && temp<=24.9){
        value.innerHTML= `<span> Your BMI is = ${bmi}</span>`;
        results.innerHTML=`<span> Normal Range </span>`;
      }
      else {
        value.innerHTML= `<span> Your BMI is = ${bmi}</span>`;
        results.innerHTML=`<span> Over weight </span>`; 
      }
    } 
})