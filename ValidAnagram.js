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


//logic/approach
// the function first check if the length of string is same or not
//  if not it returns false because anagrams must have same number of length to be valid
// then it create empty object i.e. charCount to track frequencies of str1
// it loop through the str1 and increment the count of each character in charCount
// it loop through the str2 and decrement the count of each character in charCount
// if the character in str2 is not in charCount or it is 0 then it returns false 
// if all character match correctly it  returns true that is strings are anagrams


// Time Complexity
// the function goes through each character of the first string once to count them O(n) Times 
// then it goes through each character of the second string to check against the count O(n) time
// so whole function runs in O(n) times where n is length of the strings

// Space Complexity
// we use a hash map to count characters in the first string.
// In the worst case if all characters are unique it requires O(n) space.
// If the strings contain only lowercase letters the map can have at most 26 keys.
// So the space becomes O(1) constant for typical English words.
