## Why is any labeled a "type safety hole," and why is unknown the safer choice for handling unpredictable data? Explain the concept of type narrowing.

#### The Any Type : Why its called a "Type Safety Hole"

When using typescript, what the any keyword does is totally turn type checking Off. Using any can be harmful and crash our code at runtime.This poses as very risky because the whole purpose of using Typescript is making the varible types specific. That raises another question , So what should we do if we don't know the variable type or if it's dynamic?

```typescript

  let num : any = 1.224;

  num.toFixed(2) // does not cause an error
  num.toUpperCase() // still no error but crashes at runtime

```

#### The Unknown Type : The Safer Alternative

When we don't know or can't specify the datatype of a certain variable , the safer option is to use the unknown type. The reason it's safer is because it does not completely turn off type checking like the 'any' datatype , rather it uses something like an ID check for variables meaning when we use unknown as datatype we have to prove the type of data the variable is before we can use it or call methods with it.

```typescript

  let num : unknown = 1.224;

  num.toFixed(2) // causes error. cannot use it yet.
  num.toUpperCase() // Also causes error , Type checking is active.
```

#### Type Narrowing: runtime type checks

Type narrowing is the application of the ID analogy where we prove to typescript which datatype our unknown varible is unlocking the uses and methods of the datatype. This allows for dynamic datatype decalaration with all the perks of typescript staying intact. Like in the following example code snippet: 

```typescript
  const typeNarrowing = (value: unknown) => {
    if(typeof value === 'string'){
      value.toUpperCase(); // in this if scope , the value is a string
    }else if(typeof value === 'number'){
      value.toFixed(2); // in this if scope , the value is a number
    }
  }
```
The above method is called 'typeof narrowing'. There is also another type of type narrowing known as 'instanceof narrowing'. for Example:

```typescript
  const handleError = (error: unknown) => {
    if(error instanceof Error){
      return error.message; // Here typescript can identify it as an error object
    }else{
      return ("Unknown error: " + error);
    }
  }
```

So in simple words, the any type is a 'don't know, don't care' type, the unknown type is 'don't know but still care' and type narrowing is the solution that to the problem that unknown datatypes pose.