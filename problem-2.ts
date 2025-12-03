type Person ={
    name: string;
    age: number;
};

function getAdults(people: Person[]): Person[] {
    return people.filter(p=> p.age >=18);
}


// test
const persons = [
    {name:  "Joy", age: 35 },
    {name: "Anna", age: 12},
    {name: "Summi", age: 20}
];

console.log(getAdults(persons));

