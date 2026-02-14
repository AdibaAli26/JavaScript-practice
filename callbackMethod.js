function calculate(fn,a,b){
    return fn(a,b);
}
const add=(x,y)=>x+y;
const sub=(x,y)=>x-y;
const mul=(x,y)=>x*y;
console.log(calculate(add,10,6));
console.log(calculate(sub,10,6));
console.log(calculate(mul,10,6));