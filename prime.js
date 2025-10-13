let n=4;
let f=0;
for(let i=2;i<=n;i++){
    if(i%n==0){
       f=1;
       break;
    }
}
if(f==0){
    console.log("prime");
}
else{
    console.log("not prime");
}
    
