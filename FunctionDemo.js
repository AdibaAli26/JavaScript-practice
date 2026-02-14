// function calculator(x,y){
//     console.log("Calculating two numbers...");
//     return x+y;
// }
// console.log(calculator(12,12));
// console.log(calculator("Adiba hates " ,"Sohaib"));


//Anonymus function
// let calculate=function (x,y){
//     console.log("Calculating two numbers")
//     return x+y;
// }
// console.log(calculate(12,13));

//Arrow functions:
// let calculate=(x,y)=>{
//     console.log("Arrow function called");
//     return x+y;
// }
// console.log(calculate(12,13));

// setTimeout(()=>{
//     console.log("Hello javascript")
// },1000);




function myTimer(){
    let now=new Date();
    document.getElementById("timer").innerHTML=now.getHours()+":"+now.getMinutes()+":"+now.getSeconds();
};

function buttonClick(){
    let name=document.getElementById("name").value;
    document.getElementById("a").innerText=name;
    //alert("Your name "+name);
    document.getElementById("b1").innerText="Button clicked";
    document.body.style.backgroundColor="pink";
}
setInterval(myTimer,1000);