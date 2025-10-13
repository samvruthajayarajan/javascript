// let ar=[1,2,3,4,5];
// let rev="";
// for(let i=ar.length-1;i>=0;i--){
//     rev+=ar[i]+" ";
// }
// console.log("reversed array:",rev );


// let ar[];
// let rev="";
// strrev


// let ar=[1,2,3,4,5];
// let rev="";
// for(let i=ar.length-1;i>=0;i--){
//     rev+=ar[i];
//     for(let j=0;j<=i;j++){
//         if(ar[i]>ar[j]){
//             let temp=ar[i];
//             ar[i]=ar[j];
//             ar[j]=temp;
//         }
//     }
// }
// console.log("reversed array:",ar);


// let ar=[1,2,3,4,5];
// for(let i=0;i<ar.length/2;i++){
//     let temp=ar[i];
//     ar[i]=ar[ar.length-1-i];
//     ar[ar.length-1-i]=temp;
// }
// console.log(ar);

let ar=[1,2,3,4,5,6,7,8,9,10];
for(let i=0;i<ar.length;i++){
    if(ar[i]%2!=0){
        for(let j=i;j<ar.length;j++){
            ar[j]=ar[j+1];
        }
        ar.pop();
    }
}
console.log(ar);

