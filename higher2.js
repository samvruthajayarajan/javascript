const students = [
    { name: "Alice", score: 95, subject: "Math" },
    { name: "Bob", score: 67, subject: "Science" },
    { name: "Charlie", score: 82, subject: "English" },
    { name: "David", score: 74, subject: "History" },
    { name: "Eve", score: 58, subject: "Art" },
    { name: "Frank", score: 89, subject: "Physics" },
    { name: "Grace", score: 91, subject: "Biology" },
];
// Filter Students Who Scored Above 70
// var founds=students.filter((item)=>{
//     return(item.score>70)
// })
// console.log(founds);


// Assign Grades to Students Based on Their Scores:
// A: Score ≥ 90
// B: Score ≥ 80 and < 90
// C: Score ≥ 70 and < 80
// D: Score ≥ 60 and < 70
// F: Score < 60
const studentsmark=students.map(student => {
    let grade;
    if(student.score>=90){
        grade='A';
    }
    else if(student.score>=80){
        grade='B';
    }
    else if(student.score>=70){
        grade='C';
    }
    else if(student.score>=60){
        grade='D';
    }
    else{
        grade='F';
    }
    return{student,grade};;
})
console.log(studentsmark);

// Calculate the Total Score of All Students
let Total = students.reduce((sum,students) => {
    return sum + students.score;
}, 0);

console.log(Total);

// Calculate the Average Score of Students
let avg=Total/students.length;
console.log(avg);


// Find Students Who Scored Above the Average Score
var founds=students.filter((item)=>{
  return(item.score>avg)
})
console.log(founds);
