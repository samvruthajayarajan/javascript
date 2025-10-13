setTimeout(()=>{
    console.log("one");
},1000)

setTimeout(()=>{
    console.log("two");
},2000)
console.log("three");
console.log("four");
console.log("five");
console.log("six");
console.log("seven");
console.log("eight");
console.log("nine");
console.log("ten");
let int=setInterval(()=>{
    console.log("New program");
},1000)
 setTimeout(()=>{
    clearInterval(int);
 },4000)