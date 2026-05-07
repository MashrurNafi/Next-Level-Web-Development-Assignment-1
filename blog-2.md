## How do Generics allow you to build reusable components and functions that stay strictly typed regardless of the data structures passed in?

Generics are one of the most powerful features of Typescript which allows us to create components and functions that work with any data type. Without generics we have two options:

1. Use 'any' datatype and lose all type safety.
2. Duplicate code for every datatype that we want out function to handle.

Generics solves this by letting us reuse our code for different datatypes while preserving full type information for whatever is passed in.

Example:

```typescript
  funtion add<T>(item1: T,item2: T) : T {
    return item + item;
  }
  const numAdd = add(2,5); // returns 7, works with number types
  const strConcat = add("Psycho", "therapist") // returns the string Psychotherapist , works with strings
```
The <T> is a type parameter that typescript either uses the type the user explicitly passes or infers it from the Arguments passed.

This is how generics let us write the logic once while typescript enforces the correct types every time it's use , with no compromises on type safety.