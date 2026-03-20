function countWords(sentence) {
    const words = sentence.trim().split(/\s+/);
    return words.length;
}

console.log(countWords("JavaScript is fun"));        // 3
console.log(countWords("Hello World"));              // 2
console.log(countWords("  Web Application Dev  ")); // 3
