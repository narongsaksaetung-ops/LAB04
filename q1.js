function convertTemperature(temp, scale) {
    if (scale === "C" || scale === "c") {
        return (temp * 9 / 5) + 32;
    } else if (scale === "F" || scale === "f") {
        return (temp - 32) * 5 / 9;
    } else {
        return `Invalid scale: ${scale}. Please use 'C' or 'F'.`;
    }
}

console.log(convertTemperature(0, "C"));   // 32
console.log(convertTemperature(100, "C")); // 212
console.log(convertTemperature(32, "F"));  // 0
