let orders = [
  {oid: 1, customer: "John", amount: 2500, status: "delivered"},
  {oid: 2, customer: "Alice", amount: 800, status: "pending"},
  {oid: 3, customer: "Bob", amount: 1200, status: "delivered"},
  {oid: 4, customer: "Charlie", amount: 5000, status: "cancelled"},
  {oid: 5, customer: "David", amount: 1500, status: "pending"}
];
// List all customers who have pending orders.
var founds=orders.filter((item)=>{
     return(item.status=="pending")
 })
console.log(founds);

// Display orders with amount greater than 2000.
var founds=orders.filter((order)=>{
     return(order.amount>2000)
 })
console.log(founds);

// Find the order with the highest amount.
let highest = orders.reduce((max,orders) => {
    return orders.amount > max.amount ? orders : max;
});

console.log(highest);

// Find the total revenue from delivered orders.
let Total = orders
orders.filter((order)=>{
     return(order.status=="delivered")
 })
 orders.reduce((sum,orders) => {
    return sum + orders.amount;
}, 0); 

console.log(Total);

// count how many orders are in "pending" status
var count=orders.filter((item)=>{
     return(item.status=="pending").length;
 })
console.log(count);

// check if any orders is above 10,000
let any=orders.some((order)=>{
    return (order.amount>10000);
})
console.log(any);

// create an array of objects with only{customer,amount}
let array=orders.map((order)=>{
    return({customer:order.customer,amount:order.amount});
})
console.log(array);

// find the first cancelled order
let cancelled=orders.find((order)=>{
    return (order.status=="cancelled");
})
console.log(cancelled);

// calculate the average amount of all orders
let avg = orders.reduce((sum,order) => {
    return sum + order.amount/orders.length},0);
console.log(avg);