let ar=[5,2,10,4,8];
for(let i=0;i<ar.length;i++)
    {
        for(let j=0;j<ar.length-i;j++)
            if(ar[j]>ar[j+1])
            {
                let temp=ar[j];
                ar[j]=ar[j+1];
                ar[j+1]=temp;
            }
    }
console.log(ar);
console.log("second largest:"+ ar[ar.length-2]);


