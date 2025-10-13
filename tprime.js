let n=12;
let a=[];
let c=0;
for(let i=2;i<n;i++){
    let prime=true;
for(let j=2;j<=i/2;j++){
    if(i%j==0){
        prime=false;
        c++;
        break;
    }
}
if(prime){
    a.push(i);
}
}
console.log(a);

console.log("count:",c);
