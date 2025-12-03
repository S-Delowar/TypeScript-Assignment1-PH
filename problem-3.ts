function reverseArray<T>(...items: T[]): T[] {
    return items.reverse();
}


// test
const result = reverseArray("apple", "banana", "cherry");
console.log(result);

// test2
console.log(reverseArray(50, 60, 70));