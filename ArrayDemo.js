// var nameArr=["Sohaaib","Mahi","Kalyani","Aditi","Mrunal"];
// console.log(nameArr);
// nameArr.push("Adiba");
// console.log(nameArr);
// for (n in nameArr){
//     console.log(nameArr[n])
// }
// //enhanced for loop:
// for(n of nameArr){
//     console.log(n)
// }
// //foreach loop:
// nameArr.forEach(n=>console.log(n));
// //simple for loop
// for (let i=0;i<nameArr.length;i++){
//     console.log(nameArr[i]);
// }

var EWmployees=[
    {"empid":1001,
        "name":"sohaib",
        "age": 22
    },
    {"empid":1002,
        "name":"mahi",
        "age": 22
    },
    {"empid":1003,
        "name":"kalyani",
        "age": 22
    },
    {"empid":1004,
        "name":"aditi",
        "age": 22
    },
    {"empid":1005,
        "name":"mrunal",
        "age": 22
    }

]
console.log(EWmployees);
document.writeln("<table border=2>");
document.writeln("<tr><th>"+"Employee ID"+"</th><th>"+"Employee Name"+"</th><th>"+"Employee age"+"</tr>")
for(e of EWmployees){
    document.writeln("<tr><td>"+e.empid+"</td><td>"+e.name+"</td><td>"+e.age+"<tr>");
    console.log(e.empid+"\t"+e.name+"\t"+e.age);
}
document.writeln("</table>");
