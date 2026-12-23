# Encapsulation vs. Abstraction

| Aspect | Encapsulation | Abstraction |
|---|---|---|
| Meaning | Bundles data and related methods, while controlling access to an object's internal state. | Hides implementation details and exposes only the essential behavior. |
| Main purpose | Protects data and keeps it valid by controlling how it is accessed or changed. | Reduces complexity by showing users what an object can do without requiring them to know how it works. |
| Focus | How an object's state and implementation are protected. | Which operations or behaviors are available. |
| Common TypeScript tools | `private` and `protected` members, plus methods that manage state. | `interface` and `abstract class` declarations that define a public contract. |
| What is hidden | Internal state and implementation details that callers should not access directly. | The implementation behind the exposed contract. |
| Example | A `BankAccount` keeps `balance` private and exposes `deposit()` and `withdraw()` methods. | A `PaymentMethod` interface exposes `pay()`; card and wallet classes can implement it differently. |
| Benefit | Prevents uncontrolled changes and helps maintain object invariants. | Lets callers use a simple contract while implementations can vary or change. |
| Relationship | Often helps implement abstraction by protecting the details behind a public API. | Describes the simplified API that callers interact with. |

## In short

- **Encapsulation** is about controlling access to data and implementation.
- **Abstraction** is about exposing essential behavior while hiding unnecessary detail.
