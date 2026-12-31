# Lesson 1 — HTML and the DOM tree

## What components does an HTML tag consist of, and which of them are the raw material for writing a locator?

An HTML tag consists of: the tag name, such as `input`; attributes in name="value" form, such as `type="email"`, `name="email"`, `class="field required"`; and, if the tag has content, the text inside it together with a closing tag — for example, a button with the text "Log in". Those four things — tag, attribute, text, and position in the tree — are the entire raw material for writing a locator.

## What is the DOM, and what do the terms parent, child, ancestor, descendant, and siblings mean?

The DOM is the tree formed when HTML tags nest inside one another. The parent is the directly enclosing tag, a child is a tag directly inside it, an ancestor is any enclosing tag at any level, a descendant is any tag inside at any level, and siblings are tags that share the same parent. A selector is essentially a path pointing to one node in this tree.

## What are the three most important attributes when writing a locator, and which attribute is ideal for testing?

- `id`: under the HTML standard it is unique across the whole page, so if there is a stable id it is almost always the best locator; but many pages have no id, or the id is auto-generated, which makes it useless.
- `class`: used for CSS, not unique, and an element can have several classes separated by spaces — for example, `class="field required"` is two separate classes, `field` and `required`, not one class named "field required".
- `data-testid` (or `data-test`, `data-qa`): an attribute developers add purely for testing; it is the ideal locator because it is not used for CSS, so nobody changes it when the UI is restyled.

# Lesson 2 — DevTools: the 2-second feedback loop

## How do you check a selector in the Elements tab, and what does the match count tell you?

Open F12, go to the Elements tab, press Ctrl+F (Cmd+F on Mac) and type the selector: Chrome highlights the matching elements and shows something like 1/3, meaning you are on result 1 of 3 matching elements. That number is the most important piece of information: a locator used with findElement must return exactly 1/1. If it returns 1/5, Selenium will take the first element — which may be right or wrong, and will become wrong the moment a developer adds a new element.

## How do `$$()` and `$x()` in the Console differ?

In the Console tab, `$$("input.field")` returns an array of elements matching a CSS selector, and adding `.length` gives the count — that is the number to look at. `$$` is just shorthand for `document.querySelectorAll`. Meanwhile, `$x("//input[@type='email']")` is for XPath. Compared with Ctrl+F, this approach is more precise because you can see each element returned, and hovering over a result makes Chrome highlight that element on the page.

## Why can an element found by a selector still not be clickable?

Because a hidden element still lives in the DOM and still matches the selector. For example, a modal hidden with `display: none` still contains its buttons, so the selector still counts them. In Selenium, findElement finds that element but `click()` throws an `ElementNotInteractableException`. A great many tests fail for this reason: the selector count is right, but it matched a hidden element.

# Lesson 3 — The four core CSS patterns

## What are the four core CSS selector patterns?

- `#value` selects by id, for example `#login-box` is the element whose id is login-box.
- `.value` selects by class, for example `.btn-primary` is every element with the btn-primary class.
- `tag` selects by tag name, for example `input` is every input tag.
- `[attr='value']` selects by any attribute, for example `[type='email']` is every element whose type is email.

Remember: `#` is id, `.` is class — two symbols you will encounter thousands of times in automation work.

## In a CSS selector, what does writing conditions with no space between them mean, and why is an accidental space dangerous?

Writing them together, with no space between the parts, means all the conditions apply to the same element: `input.field` is an input tag that has the field class, `.field.required` is an element with both classes, and you can combine as many conditions as you like. In contrast, `.field required` with a space is interpreted as "a tag named required inside an element with the field class" — there is no HTML tag named required, so it returns 0 results. A space in a CSS selector is never meaningless; it is always a combinator.

## When do you use the attribute match variants `^=`, `$=`, `*=`, and what must you be careful about with `*=`?

- `[data-testid]` only requires the attribute to exist, with any value.
- `[type='email']` matches exactly.
- `[data-testid^='view-']` matches values starting with "view-".
- `[data-testid$='-TC001']` matches values ending with that string.
- `[class*='btn']` matches values containing the string "btn" anywhere.

The `^` and `$` symbols are very useful when an attribute value has a fixed part and a changing part, like an auto-generated id. But be careful with `*=`: it matches a substring, not a whole class, so `[class*='btn']` matches both `class="btn danger outline"` and `class="submit-btn-wrapper"`, even though the latter has no class named `btn`.

# Lesson 4 — Relationships in the tree

## What are the four combinators in CSS selectors?

- Space (descendant): the element is inside, at any number of levels.
- `>` (child): a direct child, exactly one level.
- `+` (adjacent sibling): the immediately following sibling.
- `~` (general sibling): all following siblings.

The one to be most careful with is `>`: it goes exactly one level, for example `.bug-list > .badge` returns 0 because the badge is a grandchild of the ul, not a child. If you are not sure about the structure, using a space is safer.

## When writing a CSS selector, what is the technique of narrowing scope with an ancestor element, and why shouldn't you add too many levels?

This is the most-used technique in practice: put an ancestor with a stable id at the start of the selector, for example selecting the email field inside the login form instead of an email field anywhere on the page. It makes the locator both clear and safe from colliding with similar elements elsewhere. But don't add too many levels, because each level is a point that can break when a developer changes the layout.

# Lesson 5 — Filtering by position and substring

## How does `nth-child(n)` count, and how does it differ from `nth-of-type(n)`?

`nth-child(n)` counts from 1, not from 0 like an array in Java. It means "the nth child of its parent" and counts all children, not just the tag type being selected: `p:nth-child(2)` only selects a p tag if it really is the 2nd child; if the 2nd child is a different tag, it returns 0. To select "the 2nd p tag among the p tags", you must use `p:nth-of-type(2)`.

## What are `:not()` and `:has()` in CSS selectors used for?

`:not()` is used for exclusion without having to list everything, for example selecting buttons that are not the primary button, or bug items that don't have `data-severity='minor'`. `:has()` is modern CSS's only ability to "go up to the parent": it selects an element based on the children inside it, for example selecting the row that contains a cell with a fail result. `:has()` runs on new browsers, and since Selenium passes the selector down for the browser to process, it can be used in real code; but if the environment runs an old browser, XPath is still more reliable.

## What three limitations of CSS selectors force us to learn XPath?

- It cannot select by text: standard CSS has no `:contains()`.
- It cannot go up to the parent, except for `:has()`.
- It cannot go back to a preceding sibling: there are only `+` and `~`, and both go forward.

These three limitations are the entire reason Lesson 6 on XPath exists.

# Lesson 6 — XPath

## When should you use XPath instead of CSS?

The principle is to use CSS by default and only switch to XPath when you need one of the three things CSS cannot do: select by text, go up to the parent, or go back to a preceding sibling. CSS is preferred because it is shorter, easier to read, and easier to maintain when managing hundreds of locators. In XPath syntax, `//` means search anywhere downwards, `/` means direct child, and `@` precedes an attribute name.

## Why can `//li[text()='Login sai']` fail to match even though that text is clearly visible on the page?

Because `text()` only takes the element's direct text node, while the dot `.` takes all the text including that of child tags. In the example, the words "Login sai" are inside a child `span` tag of the `li`, so they are not the `li`'s direct text and `text()` does not match; to match, you need `contains(.,'Login sai')`. When a text-based selector doesn't work even though the text is clearly correct, this is the number one cause. In addition, `normalize-space()` is usually the best choice when matching text because it strips leading/trailing whitespace and collapses consecutive whitespace.

## How do `//input[2]` and `(//input)[2]` differ?

`//input[2]` is not "the 2nd input on the page" — it means "any input that is the 2nd `input` among its parent's children", so it can return many elements or none at all. `(//input)[2]` is "the 2nd input in the entire result set", thanks to the parentheses wrapping the whole expression before numbering. XPath also counts from 1, like `nth-child`.

## Why should you never use absolute XPath?

Absolute XPath starts from the root of the tree, like `/html/body/main/section[1]/form/input[2]`, and depends entirely on the page structure: a developer only has to add one wrapping div and the whole locator breaks. This is exactly what Chrome's "Copy full XPath" feature produces. Instead, always start with `//` plus a condition on an attribute or text.

# Lesson 7 — Stable locators

## What is the priority order for writing a stable locator?

1. `data-testid` — added by developers specifically for testing; nobody changes it when the UI changes; the best option.
2. A stable id — check whether it is an auto-generated id; hash-like ones are unusable.
3. Functionally meaningful attributes such as `name`, `type`, `placeholder`, `aria-label` — changing them changes the functionality too, so they are relatively durable.
4. Text via XPath — structurally durable but breaks when the language changes or the wording is edited; be careful with multilingual apps.
5. A meaningful class, for example `.login-form` or `.btn-primary`.
6. Position, such as `nth-child` or an XPath index — only when there is no other way; adding one element breaks it.
7. Absolute XPath — never use it.

# Lesson 8 — Four special cases

## Which four special cases make a correct locator still unable to interact with an element?

- iframe: it embeds a completely different document, and selectors from the outer page cannot see inside it; the sign is that Ctrl+F in Elements finds the element but the code reports NoSuchElementException, and with Selenium you must `switchTo().frame(...)` first, then `switchTo().defaultContent()` when done.
- Shadow DOM: a web component has its own sealed-off DOM that neither CSS nor XPath can pierce; you need `getShadowRoot()` or JavaScript.
- Hidden elements: still in the DOM and still matching the selector, but not clickable.
- Flutter Web: it usually renders with CanvasKit, drawing the entire UI onto a single canvas tag, so there are no input or button tags to write selectors for; when you receive an automation request for a Flutter web app, the first thing to do is open DevTools and see whether the DOM has real elements or only a canvas, because the answer decides which tool to choose.
