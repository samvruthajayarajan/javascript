let message= "  Coding is FUN when you practice consistently!  ";
// Find the length of the string (before trimming spaces).
let l=message.length;
// Remove extra spaces from the start and end of the string.
let t=message.trim();
// Get the character at the 10th position (after trimming).
console.log(t[10]);
// Find the Unicode value of the last character in the string (after trimming).
console.log(t.charCodeAt(t.length-1));
// Extract the word "FUN" using slice().
console.log(t.substring(9,13));
// Extract the word "Coding" using substring().
console.log(t.substring(-1,6));
// Extract the word "practice" using substr().
console.log(t.substr(23,8));
// Replace the word "FUN" with "enjoyable".
let tnew=t.replace("FUN","enjoyable");
console.log(tnew);
// Replace all occurrences of "o" with "O".
let tnew2=t.replaceAll("o","O");
console.log(tnew2);
// Split the string into an array of words
console.log(t.split(" "));
// Replace all spaces with hyphens in a string
console.log(t.replaceAll(" ","-"));
// Count vowels in a string
let c=0;
for(let i=0;i<t.length;i++){
    if(t[i]=='a'||t[i]=='e'||t[i]=='i'||t[i]=='o'||t[i]=='u'||t[i]=='A'||t[i]=='E'||t[i]=='I'||t[i]=='O'||t[i]=='U')
        c++;
    }
console.log(c);
// .Check if a string is a palindrome
t="malayalam";
let rev=t.split('').reverse().join('');
console.log(rev);
if(t==rev){
    console.log("palindrome");
}
else{
    console.log("not palindrome");
}


// Check if two strings are anagrams
let s1="listen";
let s2="silent";
let a=s1.split('').sort().join('');
let b=s2.split('').sort().join('');
if(a==b){
    console.log("anagram");
}
else{
    console.log("not anagram");
}

// Find the longest word in a sentence 
// console.log(t.);
