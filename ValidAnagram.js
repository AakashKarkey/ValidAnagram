// to check if two strings is anagram or not
function isAnagram(str1, str2) {
    if (str1.length !== str2.length) return false;
    const charCount = {};
    for (let char of str1) {
        charCount[char] = (charCount[char] || 0) + 1;
    }

    for (let char of str2) {
        if (!charCount[char]) return false; 
        charCount[char]--;
    }
    return true;
}


console.log(isAnagram("listen", "silent")); 
console.log(isAnagram("rat", "car"));       
console.log(isAnagram("evil", "vile"));    
console.log(isAnagram("hello", "bello"));  