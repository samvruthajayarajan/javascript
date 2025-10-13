let ar=['apple','kiwi','mango',' lemon'];
let b=[];
for(let i=0;i<ar.length;i++){
    if(ar[i]=="mango")
        ar.splice(i,1);
}
console.log(ar);

