# Trang 1 — Introduction to CSS

## What is CSS? What components does a CSS rule consist of, and what are the ways to add CSS to a page?

CSS (Cascading Style Sheets) is a style sheet language used to describe the presentation of a document written in HTML — it controls colors, fonts, layout, spacing, and backgrounds; in other words, HTML tells the browser what to display, while CSS tells it how to display it. A CSS rule consists of a selector (which selects the HTML element) and a declaration block containing property: value pairs, for example `h1 { color: blue; font-size: 24px; }`. There are 3 ways to add CSS: inline, using the `style` attribute directly in the HTML tag; internal, using a `<style>` tag in the `<head>` section; and external, using a separate `.css` file linked via `<link rel="stylesheet" href="style.css">` — the external approach is recommended for large projects because it separates content from design and is reusable.

# Trang 2 — CSS Selectors

## Name the basic types of CSS selectors and their order of specificity.

The basic selectors include: the element selector, which selects by tag name (for example `p`); the class selector, which uses a dot (`.note`, reusable across many elements); the id selector, which uses a hash (`#title`, unique, used only once on a page); the universal selector `*`, which selects every element; and the attribute selector, such as `input[type="text"]`. There are also combinators: descendant (`div p` — a descendant), child (`ul > li` — a direct child), adjacent sibling (`h1 + p` — the immediately following sibling), and general sibling (`h1 ~ p` — all following siblings). In terms of specificity from highest to lowest: ID is highest, followed by class, attribute, and pseudo-class, then element and pseudo-element, and lowest is the universal selector — a more specific selector overrides a less specific one when both target the same element.

# Trang 3 — Colors, Units & Values

## In CSS, how does `rgba()` differ from `rgb()`? How does the `em` unit differ from `rem`?

The `rgb()` function declares a color by its three Red, Green, and Blue channels with values from 0–255, for example `rgb(255, 99, 71)` is fully opaque. The `rgba()` function is RGB plus an Alpha channel indicating opacity from 0 to 1, for example `rgba(255, 99, 71, 0.5)` is 50% transparent; similarly, `hsla()` is `hsl()` with added transparency. As for units, `em` is a relative unit based on the font-size of the parent element, while `rem` is relative to the root font-size of the `html` element. The page recommends preferring `rem` over `px` for font-size and using relative units (`%`, `em`, `rem`, `vw`, `vh`) for responsive design, because `px` is a fixed pixel.

# Trang 4 — Text & Fonts

## What should you keep in mind when declaring `font-family`? What are `font-weight` and `line-height` used for?

The `font-family` property specifies the typeface for text and should list several fallback fonts in order, always ending with a generic family such as `serif`, `sans-serif`, or `monospace`, for example `font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;`. The `font-weight` property defines how thick or thin the text is, taking values from 100 (thin) to 900 (very bold), where 400 is normal and 700 is bold. The `line-height` property sets the line height of a text block; the page recommends using a unitless value such as `line-height: 1.6;`, and around 1.4–1.8 is easy to read.

# Trang 5 — Box Model

## What layers does the CSS box model consist of? How does `box-sizing: border-box` differ from the default value?

Every HTML element is a rectangle, and the box model describes that structure with 4 layers from the inside out: content (the actual content such as text and images), padding (the space between the content and the border), border (the outline surrounding the padding and content), and margin (the space outside the border, transparent and with no background). By default, `width` and `height` apply only to the content area (`box-sizing: content-box`). When you set `box-sizing: border-box`, `width`/`height` include the content, padding, and border, making layout easier to control. When writing the 4-value shorthand for `margin`/`padding` (for example `margin: 20px 10px 30px 15px;`), the order is top – right – bottom – left.

# Trang 7 — Display, Visibility & Overflow

## How does `display: none` differ from `visibility: hidden`? How does the `overflow` property handle overflowing content?

The value `display: none` completely hides the element and removes it from the layout, meaning the element takes up no space. In contrast, `visibility: hidden` makes the element invisible but it still takes up space in the layout, while `visibility: visible` is the default display. The `overflow` property controls what happens when content overflows the element's box: `visible` is the default (content is not clipped), `hidden` clips the overflowing content without a scrollbar, `scroll` clips the content and always shows a scrollbar, and `auto` only shows a scrollbar when needed.

# Trang 8 — Positioning & Z-index

## What `position` values are there in CSS? What is an `absolute` element positioned relative to, and when does `z-index` work?

CSS has 5 `position` values: `static` is the default (the element follows the normal document flow and offsets do not apply), `relative` positions the element relative to its own normal position, `absolute` removes it from the normal flow and positions it relative to the nearest ancestor whose position is not static, `fixed` positions it relative to the viewport (the browser window) so it stays fixed while scrolling, and `sticky` behaves like relative until it reaches a scroll point, then sticks like fixed. Therefore, when using `absolute`, the page recommends making sure the parent element has `position: relative` (or another non-static value) so the child is positioned correctly relative to the parent. The `z-index` property controls stacking order and only works on positioned elements (relative, absolute, fixed, sticky); a higher `z-index` sits on top, and if they are equal, the element appearing later in the HTML sits on top.

# Trang 9 — Flexbox

## What is Flexbox? How do `justify-content` and `align-items` differ?

Flexbox is a one-dimensional layout method for arranging elements in a row or a column, activated with `display: flex` on the parent element (the flex container), while its direct children become flex items. The `flex-direction` property sets the direction of the items: `row` is the default, and there are also `row-reverse`, `column`, and `column-reverse`. The `justify-content` property aligns items along the main axis (horizontal by default) with values such as `flex-start`, `center`, `space-between`, `space-around`, and `space-evenly`. The `align-items` property aligns items along the remaining axis (the cross axis) with values such as `stretch` (the default), `center`, `flex-start`, `flex-end`, and `baseline`.

# Trang 10 — CSS Grid

## How does CSS Grid differ from Flexbox? What are `grid-template-columns` and the `fr` unit used for?

CSS Grid is a two-dimensional layout system that allows designing complex layouts with both rows and columns, while Flexbox is a one-dimensional layout (row or column). Grid is activated with `display: grid` on the parent element, and its direct children become grid items. The `grid-template-columns` property defines the number and size of the columns (similarly, `grid-template-rows` is for rows); values can use `px`, `%`, `fr`, `auto`, or `minmax()`. The `fr` unit represents a fraction of the remaining space in the container, for example `grid-template-columns: 1fr 2fr 1fr;` divides the container into 3 columns in a 1:2:1 ratio, and `gap` creates spacing between rows and columns.

# Trang 11 — Pseudo-classes & Pseudo-elements

## How does a pseudo-class differ from a pseudo-element? Give examples of each.

A pseudo-class styles an element based on its state, written with a single colon, for example `:hover` when the user moves the mouse over it, `:active` when the element is being clicked, `:focus` when the element has keyboard focus, `:first-child` selects the first child, and `:nth-child(n)` selects the nth child. A pseudo-element styles a specific part of an element, written with a double colon, for example `::before` and `::after` insert content before/after the element (using the `content` property), `::first-letter` styles the first letter, and `::selection` styles the selected text. In short, as the page puts it: a pseudo-class is a state of the element, a pseudo-element is a part of the element. For links, the pseudo-class order should follow LVHA: `a:link` → `a:visited` → `a:hover` → `a:active`.

# Trang 12 — Transitions, Transforms & Animations

## How does `transition` differ from `animation` in CSS?

The `transition` property allows a property value to change smoothly over a period of time (its syntax includes property, duration, timing-function, and delay), but it needs to be triggered by a state change such as hover or focus, goes from one state to another, and does not use keyframes — suitable for a button hover effect. In contrast, `animation` creates effects based on `@keyframes` with multiple stops such as 0%, 50%, and 100%, can run automatically, has multiple keyframes, and gives better sequence control (for example a loading spinner), with properties such as `animation-name`, `animation-duration`, and `animation-iteration-count: infinite` to loop infinitely. The page recommends using transition for simple state changes and animation for complex sequences. In addition, `transform` lets you transform an element with functions such as `translate()` to move, `rotate()` to rotate, `scale()` to enlarge/shrink, and `skew()` to slant.

# Trang 13 — Responsive CSS & Media Queries

## What are media queries in CSS used for, and what is the mobile-first approach?

Media queries let you apply different styles depending on device conditions, with the syntax `@media media-type and (condition) { /* CSS rules */ }`, where the condition is usually based on `width`, `min-width`, `max-width`, `height`, or `orientation`. The mobile-first approach is what the page recommends: step 1, write the base styles for mobile as the default; step 2, add media queries using `min-width` to progressively enhance for larger screens — for example `@media (min-width: 768px)` for tablet and up and `@media (min-width: 992px)` for laptop and up. The breakpoints on the page are only suggestions (tablet from 768px, laptop from 992px, desktop from 1200px), and you should choose breakpoints that suit your own design. Thanks to responsive design, a website displays beautifully on every device and improves the user experience.
