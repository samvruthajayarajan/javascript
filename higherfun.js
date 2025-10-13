let products = [
{pid: 100, pName: 'apple', band: '5g', price: 120000, display: 'led'},
{pid: 101, pName: 'samsaung', band: '5g', price: 45000, display: 'led'},
{pid: 102, pName: 'blackberry', band: '4g', price: 50000, display: 'led'},
{pid: 103, pName: 'nokia', band: '3g', price: 1200, display: 'lcd'},
{pid: 104, pName: 'motorola', band: '4g', price: 10000, display: 'lcd'}
];
// List the names of all products.
// products.forEach((item)=>{
//     console.log(item.pName);
    
// })
// Display all products with an lcd display
// var founds=products.filter((item)=>{
//     return(item.display=="lcd")
// })
// console.log(founds);
// List the names of all products that support the 5g band.
// var founds=products.filter((item)=>{
//     return(item.band=="5g")
// })
// console.log(founds);
// Filter out and display all products with a price below 50,000
// var founds=products.filter((item)=>{
//   return(item.price<50000)
// })
// console.log(founds);
// Find and display the product with the highest price.
let highest = products.reduce((max,products) => {
    return products.price > max.price ? products : max;
});

console.log(highest);
// Find and display the product with the lowest price.
let lowest = products.reduce((min,products) => {
    return products.price < min.price ? products : min;
});

console.log(lowest);