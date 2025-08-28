let line=" ";
let rows=5;
for(let i=0;i<=rows;i++){
    for(let j=0;j<rows-i;j++){
        line +=" ";
    }
    for(let k=0;k<i;k++){
        line+=" *";
    }
    line +="\n";
}
console.log(line);
