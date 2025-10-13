let a=10;
let bin="";
let remainder;
if (a==0) {
    console.log("Binary:0");
} else {
    bin="";
while (a>0) {
        let remainder=a%2;
        bin=remainder+bin;
        a=Math.floor(a/2);
    }
    console.log("Binary:"+bin);
}