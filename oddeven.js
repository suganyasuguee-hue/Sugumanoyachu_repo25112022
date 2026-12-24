function isOddOrEven(number) 
{
    let result;
    // Use a conditional statement to check if the number is divisible by 2
    if (number % 2 === 0) {
        result = "Even";
    } else {
        result = "Odd";
    }
    return result;
}
// Call the function and print the result
console.log(isOddOrEven(11));
console.log(isOddOrEven(20));