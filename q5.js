function printStars(rows) {
    let result = "";
    for (let i = 1; i <= rows; i++) {
        result += "*".repeat(i) + "\n";
    }
    return result;
}

console.log(printStars(3));
console.log(printStars(5));
