// Write a JavaScript function to compute the factors of a positive integer.
function fact(num){
    let fact=[];
    for (let i=1;i<=num;i++){
        if(num % i==0){
            fact.push(i);
        }
    }
    return fact;
}
console.log(fact(10));