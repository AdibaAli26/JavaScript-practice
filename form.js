var name=document.getElementById("name").value;
    const nameRegex = /^[a-zA-Z]{3,30}$/
    var age=parseInt(document.getElementById("age").value);
    const ageRegex= /^[0-9]+$/
    var phone=document.getElementById("phone").value;
    const phoneRegex=/^[0-9]{10}$/
// function validate(){
    
//     if(!nameRegex.test(name)||name==" "||name.length<3){
//         alert("Enter valid name");
//     }
    
//     else if(!ageRegex.test(age)||age<0){
//         alert("Enter valid age");
//     }
    
//     else if(!phoneRegex.test(phone)||phone.length!=10){
//         alert("Enter valid phone number");
//     }
//     else{
//         alert("Form submitted successfully");
//     }
// }
function printMe(data){
    const filterCity=arr.filter((city)=>city.startsWith(data));
    renderList(filterCity);

}
const arr=["akola","nagpur","hyderabad","chennai","mumbai","pune","bangaluru","kolkata"]
// for (city in arr){
//     if(city.startsWith("p")){
//         console.log(city);
//     }
// }

const filterCity=arr.filter((city)=>city.startsWith("p"));
console.log(filterCity);

function renderList(items){
    const ul=document.getElementById("result");
    ul.innerHTML="";
    items.array.forEach(e => {
        const li=document.createElement("li")
        li.textContent=e;
        ul.appendChild(li);
    });
}
