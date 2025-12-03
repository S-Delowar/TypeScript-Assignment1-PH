function handleUnknown(input:unknown): void {
    if (typeof input === "string") {
        console.log("String value:", input);
    } else {
        console.error("Error: not a string");
    }
}

// test
handleUnknown("hello");
handleUnknown(200);