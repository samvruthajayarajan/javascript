let ar=['a','a',23,'a','ds','a','cp','a'];
let mf=1;
let c=0;
let item;
for(let i=0;i<ar.length;i++){
    for(let j=i;j<ar.length;j++){
        if(ar[i]==ar[j])
            c++;
        if(mf<c)
            mf=c;
            item=ar[i];
    }
    c=0;
}
console.log(item +"(" + mf +" item)");
