let rows=5;
let lines="";
for(let i=0;i<=rows;i++){
    for(let j=0;j<=rows;j++){
        if(i==0||i==rows||j==0||j==rows){
            lines +="*";
        }
        else{
            lines +=" ";
        }
    }
    lines +="\n";
}
console.log(lines);
