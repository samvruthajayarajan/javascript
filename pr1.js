let str="hello world from javascript";
let a=str.split(" ");
for(let i=0;i<a.length;i++){
    a[i]=a[i][0].toUpperCase()+a[i].slice(1);
}
let result=a.join(" ");
console.log(result);

