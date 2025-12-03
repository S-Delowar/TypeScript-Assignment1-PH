# Interview Questions
### 1. What is TypeScript, and how is it different from JavaScript?

=> TypeScript is a superset of JavaScript that adds static types, interfaces, generics and type checking during development. TS compiles to JS

JavaScript runs directly in browser, but TS does not.

### 2. Difference between interface and type
- interface is used for objects, classes structure while type can represent anything (union, intersection, primitive)
- inteface can be extended multiple times. type is more flexible but not reopen.
- interface is mostly preferred for OOP while type is good for complex types.

### 3. Example of Generics
```
function indentity<T>(value: T): T {
    return value;
}

identity<number>(10);
identity<string>("hello");
```

### 4. Difference betwwn unknown and any
- `any` can be assigned to anything but not for `unknown`
- using `unkown` is safer than `any`.
- `unknown` requires type checking but `any` doesn't.

### 5. Example of using `enums`
```
enum Direction {
    Up,
    Down,
    Left,
    Right
}

let move: Direction = Direction.Up;
```

### 6. What is the as keyword used for?
`as` is used for type assertion - telling TypeScript to treat a value as a specific type.
example-
```
const input = document.querySelector('#name') as HTMLInputElement;
```

### 7. "type guards" with "in" and "typeof" operators in TypeScript
**Type guards using `in`**
Used for checking if a property exists on an object type.
```
type Cat = { meow: () => void };
type Dog = { bark: () => void };

function speak(pet: Cat | Dog) {
  if ("meow" in pet) {
    pet.meow();
  }
}
```

**Type guards using `typeof`**
Used for checking primitive types (string, number, boolean, etc.).
```
function print(value: string | number) {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  }
}
```
