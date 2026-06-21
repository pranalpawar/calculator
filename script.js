let input=document.getElementsByClassName('display');
let buttons=document.querySelectorAll('button');

let string="";

let arr=Array.from(buttons);
arr.forEach(buttons=>{
    buttons.addEventListener('click' , (e)=>
    {
        if(e.target.innerHtml=='='){
            string=eval(string);
            input.value=string;
        }

        string +=e.target.innerHtml;
        input.value=string;
        
    })
})