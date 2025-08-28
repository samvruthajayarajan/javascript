let lines="";
let rows=5;
for(let i=0;i<=rows;i++){
    for(let j=0;j<=i;j++){
        lines +=" *";
    }
    lines +="\n";
}
    for(let i=rows;i>=0;i--){
        for(let j=0;j<i;j++){
        lines+=" *";
    }
    lines +="\n";
}
console.log(lines);
