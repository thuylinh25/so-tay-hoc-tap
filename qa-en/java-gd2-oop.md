# Lesson 1 — Class and object

## How do a class and an object differ, and are two objects created from the same class independent of each other?

A class is a blueprint: it only describes what information an object consists of. For example, the `TestCase` class declares the fields `id`, `tenChucNang`, `ketQua`, and `thoiGianGiay`, but it is not yet any specific test case. An object is an entity created from that blueprint with the `new` keyword — for example, `new TestCase()` creates a new object in memory and returns its address. Two objects created from the same class are independent: if you assign `tc1.id = "TC001"` and `tc2.id = "TC002"`, modifying one does not affect the other, because each variable holds its own address.

## Why can a non-static method in a class use fields directly without them being passed as parameters?

Because a non-static method always belongs to a specific object, so it knows that object's fields. For example, the `laPass()` method in the TestCase class reads the `ketQua` field directly to check `"PASS".equals(ketQua)`, and when you call `tc.laPass()`, Java knows it must read the `ketQua` of exactly the `tc` object before the dot. This also answers the static question from Stage 1: a static method is not attached to any object, so it has no fields readily available like that. Fields also differ from local variables in that they automatically get default values (`String` is null, `int` is 0, `boolean` is false), so calling `tc.id.length()` before `id` has been assigned throws a NullPointerException.

# Lesson 2 — Constructor

## What are the identifying characteristics of a constructor, and what happens to the default constructor when you write a parameterized constructor yourself?

A constructor has three characteristics: its name matches the class name exactly, it has no return type (not `void` — nothing at all), and it is called automatically when you use `new`. It solves the problem of an object existing in an incomplete state because you forgot to assign fields when creating it with an empty constructor and then setting each field by hand. If a class declares no constructor at all, Java automatically creates an empty no-argument constructor; but as soon as you declare a parameterized constructor, that empty one disappears, so `new TestCase()` becomes a compile error — if you want both forms, you have to write both.

## What is the `this` keyword used for in a constructor, and how does the bug of missing `this` show itself?

`this` means "the current object," and it is used to distinguish a field from a parameter when the two share the same name: `this.id = id;` means the `id` field receives the value of the `id` parameter. If you write `id = id;`, Java interprets it as assigning the parameter to itself — no compile error, but the field stays null, and the bug only surfaces later as a NullPointerException somewhere completely different, making it very hard to trace. In addition, `this(...)` on the first line of a constructor calls another constructor of the same class — for example, a constructor that only takes `id` calls the full constructor with the default values `"NOT RUN"` and `0`, so the initialization logic lives in only one place.

# Lesson 3 — Encapsulation

## What problem does encapsulation with `private` plus getters/setters solve, and how does a setter differ from a getter in terms of protecting data?

When fields are left open, any piece of code can assign meaningless values — for example, a negative runtime or `ketQua = "abcxyz"`. Making a field `private` means only code inside the class can access it; outside code is forced to go through methods, and methods can validate: the setter for the runtime throws an `IllegalArgumentException` as soon as it receives a negative value, instead of letting bad data flow on and cause errors elsewhere. The naming convention is `getFieldName()` / `setFieldName()`, and booleans usually use `isFixed()`. A field with only a getter and no setter is read-only after initialization.

## Why is generating getters/setters for every field the wrong approach, and how does a Page Object apply encapsulation?

If every field has a public setter, `private` protects nothing — it just adds typing. The principle is to expose only what the outside truly needs. The deeper purpose of encapsulation is not to hide fields but to guarantee the object is always in a valid state — for example, the `themKetQua(boolean pass)` method increments both the total case count and the pass count itself, so an impossible state like more passes than cases can never be created. With a Page Object, the LoginPage class keeps `driver` and the locators private with no getters, exposing only actions such as `enterEmail(...)`; that way tests read like plain language and don't depend on the page's internal details.

# Lesson 4 — Inheritance

## What code-duplication problem does `extends` solve in Page Objects, and what does `extends BaseTest` mean?

Pages like LoginPage and SearchPage all need the common operations `click`, `type`, `getText`, plus the `driver` field; if each page wrote its own, you'd have as many copies as pages, and fixing one place means fixing everywhere. Putting the common parts in `BasePage` and having each page `extends BasePage` gives the subclass all the superclass's fields and methods plus its own additions — for example, LoginPage calls `type(emailInput, email)` directly without rewriting it. Similarly, `extends BaseTest` means the test class inherits all the driver setup/teardown written once in BaseTest.

## In a subclass constructor, what rules about `super()` do you need to remember?

Constructors are not inherited, so the subclass must have its own constructor and call `super(...)` inside it so the superclass part gets initialized — for example, `super(driver)` in LoginPage calls the BasePage constructor. `super(...)` must be the first statement in the constructor. If you don't write it, Java automatically inserts a no-argument `super()`, and if the superclass has no empty constructor, you get a compile error — a very common mistake when first writing BasePage. Beyond constructors, `super` is also used to call a superclass method, for example `super.waitForLoad()` when you want to do the parent's part first and then add your own.

## How do overriding and overloading differ in Java?

The two concepts are completely different despite their similar names. Overriding is when a subclass rewrites a superclass method with an identical signature (same name, same parameters) to change its behavior, and which version runs is decided at runtime based on the actual object; you should always add the `@Override` annotation so the compiler catches a mistyped name or wrong parameters. Overloading is having multiple methods with the same name in the same class (or across parent and child) but different parameters — for example, `click(By locator)` and `click(By locator, int timeout)` — to provide convenient calling options, and which version is chosen is decided at compile time based on the arguments passed.

# Lesson 5 — Polymorphism

## In the line `BasePage page = new LoginPage(driver);`, what do the declared type and the actual type each decide?

When a variable of the parent type holds an object of the child type, two types exist at once: the declared type is `BasePage`, which decides which methods you are allowed to call; the actual type is `LoginPage`, which decides which version of the method actually runs. So `page.click(locator)` is valid because BasePage has `click`, but `page.enterEmail(...)` is a compile error because BasePage has no such method, even though the actual object does. For an overridden method, the compiler allows the call because the declared type has that method, while at runtime the actual object's version runs — this mechanism is called dynamic dispatch. Remember: the compiler decides what you can call, the runtime decides what runs.

## Why is polymorphism useful in an automation framework, for example in a method that creates a driver by browser name?

Thanks to polymorphism, a method can return a single parent type while the actual object changes based on conditions: the `createDriver(String browser)` method returns `WebDriver`, but inside it can `return new ChromeDriver()` or `return new FirefoxDriver()` depending on configuration. All the test code afterwards is written against `WebDriver` without needing to know the specific browser, so switching browsers means changing one line of configuration, not the tests. By the same principle, a `BasePage[]` array containing a mix of LoginPage, SearchPage, and DashboardPage can be looped over calling `waitForLoad()` — each page runs its own overridden version with no if statements needed.

# Lesson 6 — Abstract class and interface

## What does an abstract class force subclasses to do, and where does the real value of an abstract method lie?

A class declared `abstract` cannot be instantiated directly — for example, `new BasePage(driver)` is an error because a generic BasePage doesn't represent any specific screen. An abstract class still has constructors, fields, and regular methods with bodies, but a method declared `abstract` has no body and subclasses are required to implement it — for example, every page must write its own `isLoaded()` with that page's own way of checking. The real value is turning a verbal convention like "every page should have a way to check it has loaded" into a compiler-enforced constraint: whoever writes a new page and forgets `isLoaded()` simply cannot build.

## How does an interface differ in nature from an abstract class, and how can a class combine `extends` with `implements`?

An interface is a contract: it mainly says which methods exist, not how they work. Methods without a body are automatically `public abstract`; since Java 8, an interface can also have `default` and `static` methods with bodies. Fields are automatically `public static final`, so an interface is not used to hold an object's data. Thanks to that, two classes with no parent-child relationship, like Bug and TestCase, can both `implements Reportable` and be handled uniformly through a method that takes `Reportable[]`. The biggest difference from inheritance is that you can `extends` only one class but `implements` many interfaces, and you can do both at once — for example, `public class LoginPage extends BasePage implements Loadable`.

## When do you choose an abstract class and when an interface — what are the decision criteria?

Choose an abstract class when you need to share common code, share fields like `driver`, or when the "is-a" relationship is clear — which is why BasePage and BaseTest are abstract classes. Choose an interface when you only need to define a contract, when a class needs capabilities from multiple sources, or when the relationship is "has the ability to do something," like Reportable, Loadable, or Retryable. For the case where every page must have `isLoaded()` but the checking method differs, you use an abstract method in an abstract class, because BasePage already exists and the pages still need the shared `driver` field.

# Lesson 7 — static, final, and Object

## Every class in Java inherits from Object — what methods does that give you, and why must overriding `equals` go together with overriding `hashCode`?

Any class that doesn't extend anything is automatically made to extend `Object` by Java, so every object comes with `toString()`, `equals()`, and `hashCode()`. The default `toString()` prints something useless like `Bug@1b6d3586`, and the default `equals()` compares addresses exactly like `==`, so two Bug objects with the same id are still not equal unless the class overrides it itself. The mandatory rule is that if you override `equals()`, you must also override `hashCode()`, and two equal objects must have the same hashCode; violating this causes bugs when using HashMap/HashSet in Stage 3, like putting an object in and then not finding it. In IntelliJ you can generate this pair of methods with Alt+Insert → equals() and hashCode().

## How does a static field differ from a regular field, and what caution is needed when using static in automation with parallel execution?

Non-static fields and methods belong to each object — 10 objects have 10 separate copies. Static members belong to the class: there is only one copy shared across the whole program, called through the class name without `new` — for example, a static counter increments 3 times in total across two objects, while each object's own variable only increments by that object's own count. In automation, static suits stateless utility functions and configuration constants declared `public static final`. But you must be careful with static variables modified by many threads when tests run in parallel — that is why parallel frameworks use ThreadLocal for WebDriver instead of one shared static WebDriver variable.

# Lesson 8 — Packages and code organization

## What principles should guide package and access-modifier choices in an automation project?

A package is the folder containing classes; the `package` declaration must match the file's real path, classes in another package require an `import` to be used, and classes in the same package don't. The standard Maven structure separates `src/main/java` for support code (pages, utils, models, driver) from `src/test/java` for tests (base, tests), with one responsibility per package and pages knowing nothing about tests. For access modifiers, the principle is to choose the narrowest level that still works: fields are `private`, `driver` in BasePage is `protected` because subclasses need it, locators in LoginPage are `private` because tests should never see locators, methods that tests call are `public`, and constants like DEFAULT_TIMEOUT are declared `public static final`.

# Lesson 9 — Page Object Model

## What is the secret that makes chained calls like `.enterEmail(...).enterPassword(...)` work?

The secret lies in the return type: each action method returns the current object itself with `return this;` — for example, `enterEmail` is declared to return `LoginPage`, so its result can immediately call `.enterPassword(...)`. The `this` keyword here is exactly the "current object" learned in the constructor section. When an action moves to a different screen, the method returns the new page instead of `this` — for example, `clickLogin()` returns `new DashboardPage(driver)`; that way the return type also describes the screen-transition flow and the compiler checks it for you — if you assign the result of clickLogin to a LoginPage variable when it actually goes to the dashboard, you get a compile error right away. The biggest consequence of this model is that tests contain no `driver.findElement` lines at all, and when a locator changes, you fix exactly one place in the Page Object.
