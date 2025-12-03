type StringOrNumber<T> = T extends string ? string: number;

interface Person {
    name: string;
    age: StringOrNumber<string>;
}

const p: Person = {
    name: "Abil",
    age: "25"
};

console.log(p);