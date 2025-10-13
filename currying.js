function add(x){
    return function(y){
        return x+y;
    };
}
console.log(add(3)(4));
let addone=add(1);
console.log(addone(5));
console.log(addone(10));

