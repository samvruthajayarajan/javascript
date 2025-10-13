let a = "listen";
let b = "silent";

let str1 = a.split("");
let str2 = b.split("");

if (str1.length!==str2.length) {
    console.log("Strings are not anagram");
} else {
    for (let i =0;i<str1.length-1;i++) {
        for (let j=i+1;j<str1.length;j++) {
            if (str1[i]>str1[j]) {
                let temp=str1[i];
                str1[i]=str1[j];
                str1[j]=temp;
            }
        }
    }

    for (let i=0;i<str2.length-1;i++) {
        for (let j=i+1;j<str2.length;j++) {
            if (str2[i]>str2[j]) {
                let temp=str2[i];
                str2[i]=str2[j];
                str2[j]=temp;
            }
        }
    }

    console.log("Sorted str1:", str1);
    console.log("Sorted str2:", str2);

    let sort1=str1.join("");
    let sort2=str2.join("");

    if (sort1==sort2) {
        console.log("Strings are anagrams");
    } else {
        console.log("Strings are not anagrams");
    }
}
