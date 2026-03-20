function isPalindrome(word) {
    const reversed = word.split("").reverse().join("");
    return word === reversed;
}

console.log(isPalindrome("madam"));   // true
console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello"));   // false
