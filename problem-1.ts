// Problem 1
// Functions and Default Parameters

// Create a TypeScript program that declares a function that takes two parameters, a string and a number. The function should log the string parameter repeated the number of times specified by the number parameter. If the number parameter is not provided, it should default to 3.

function repeatedText(text: string, times: number = 3): void {
    console.log(text.repeat(times), sapa);
}

// test
repeatedText("Hello");
repeatedText("Hi", 6);