# Interface vs Abstract Class (ELI5)

| Feature | Interface | Abstract Class |
|---|---|---|
| Simple idea | A **form or rule** that says what a class must have | A **partly built parent** that gives a class some shared work |
| Main purpose | Defines a shape or contract | Shares code while requiring child classes to finish missing work |
| Can create an object from it? | No | No |
| Can contain implemented methods? | No in a normal TypeScript interface | Yes |
| Can contain properties with values? | Usually only property names/types | Yes, including fields with values |
| Can have a constructor? | No | Yes |
| Can contain abstract methods? | It contains method signatures instead | Yes |
| How a class uses it | `implements` | `extends` |
| How many can a class use? | A class can implement multiple interfaces | A class can extend only one abstract class |
| State such as variables? | Not directly | Yes |
| Code reuse? | Very little because interfaces contain no implementation | Yes, concrete methods and fields are inherited |
| TypeScript-only or runtime? | Interface is removed when TypeScript is compiled | Abstract class exists at runtime |
| Best simple analogy | A checklist: "Every worker must have these skills" | A starter kit: "Use these parts, but fill in the missing parts" |

## Easy example

```ts
interface Vehicle {
  start(): void;
}

abstract class Animal {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  move(): void {
    console.log(`${this.name} is moving`);
  }

  abstract makeSound(): void;
}

class Dog extends Animal {
  makeSound(): void {
    console.log("Woof!");
  }
}
```

## When to use which

| Use an interface when... | Use an abstract class when... |
|---|---|
| You mainly need to define a required shape | You want to share common code and variables |
| Unrelated classes may share the same contract | Child classes are closely related |
| A class needs to satisfy several contracts | You need constructors or protected shared behavior |

**Remember:** A class can use an interface for many contracts, but can extend only one abstract class.
