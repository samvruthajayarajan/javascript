let rows=5;
let lines="";
for(let i=rows;i<=0;i++){
    for(let j=0;j<rows-i;j--){
        lines+=" ";
    }
    for(let k=0;k<i;k++){
        if(k==0||k==i-1||i==rows){
            lines +="* ";
        }
        else{
            lines+="  ";
        }
    }
    lines +="\n";
}
console.log(lines);
