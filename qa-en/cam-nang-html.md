# Trang 1 — Introduction to HTML

## What is HTML, and is HTML a programming language?

HTML (HyperText Markup Language) is the standard markup language used to create the structure of web pages and tell the browser what content to display. The page states clearly that HTML is not a programming language. HTML works together with CSS and JavaScript to build websites, and HTML5 is the latest version.

## In the basic HTML document structure, what role does each part — `<!DOCTYPE html>`, `<head>`, and `<body>` — play?

`<!DOCTYPE html>` tells the browser that this is an HTML5 document, and `<html>` is the root element of the page. The `<head>` section contains meta information about the document (not displayed on the page), including `<meta charset="UTF-8">` to define the character encoding and `<title>` to set the title shown on the browser tab. The `<body>` section contains all the visible content of the web page, for example the `<h1>` tag for a heading and the `<p>` tag for a paragraph of text.

# Trang 2 — HTML Tags & Elements

## Distinguish block elements and inline elements in HTML, giving examples of each. What is a self-closing tag?

Block elements take up the full width and start on a new line, for example `<div>`, `<p>`, `<h1>`, `<ul>`, `<li>`. Inline elements only take up the width they need and do not start on a new line, for example `<span>`, `<a>`, `<strong>`, `<img>`. Some tags have no closing tag and are called self-closing tags, such as `<br>` for a line break, `<hr>` for a horizontal rule, `<img>` for an image, and `<input>` for an input field.

# Trang 3 — HTML Attributes

## How are HTML attributes written? Distinguish `id` and `class`, and what is a boolean attribute?

Attributes provide additional information about an element and are written in the opening tag as `name="value"` pairs, for example `<a href="https://example.com" target="_blank">`. The `id` attribute is a unique identifier for one element, while `class` defines a shared class name used for styling or JavaScript processing. A boolean attribute has no value — its mere presence already represents "true", for example `checked` in `<input type="checkbox" checked>`; others include `disabled`, `required`, and `readonly`.

# Trang 4 — HTML Text & Formatting

## How many heading levels are there in HTML, and how does the `<b>` tag differ from the `<strong>` tag?

HTML has 6 heading levels, from `<h1>` as the largest heading to `<h6>` as the smallest, and the page advises using headings in the correct hierarchical order. The `<b>` tag only makes text bold visually, while `<strong>` indicates text that is important semantically. Similarly, `<i>` only makes text italic visually, while `<em>` is emphasized text with semantic meaning.

# Trang 5 — HTML Links & Navigation

## What is the `<a>` tag used for? How do the `target="_blank"` attribute and anchor links `href="#id"` work?

The `<a>` tag defines a hyperlink for linking from one page to another, with the `href` attribute specifying the destination URL; for example, `<a href="about.html">About Us</a>` is a relative link within the same website. The `target="_blank"` attribute opens the link in a new tab or window, while the default `_self` opens it in the same tab. An anchor link using `href="#about"` scrolls the page to the element with `id="about"`, that is, it uses `id` to define the destination.

# Trang 6 — Images in HTML

## Which attributes does the `<img>` tag need, and what does `loading="lazy"` do?

The `<img>` tag is an empty (self-closing) tag used to embed an image, where `src` specifies the path to the image and `alt` provides alternative text for the image — both are required according to the table on the page; `width` and `height` set the dimensions but are not required. The `loading="lazy"` attribute improves page load speed because the browser only loads the image when it is about to appear in the viewport. When you need to group an image with a caption, the page uses `<figure>` with `<figcaption>` to write the caption for the image.

# Trang 7 — HTML Lists

## What types of lists does HTML have, and when is each type used?

HTML supports 3 types of lists. `<ul>` is an unordered list, displayed with bullet points, used when order does not matter. `<ol>` is an ordered list, displayed with numbers or letters (you can set `type`, `start` to begin numbering from a given number, and `reversed` to reverse the order), used when order matters. `<dl>` is a description list used for terms and their descriptions, consisting of `<dt>` for the term and `<dd>` for the description; every item in `ul`/`ol` is written with the `<li>` tag.

# Trang 8 — HTML Tables

## Which tags make up a basic HTML table? How do `colspan` and `rowspan` differ?

A table is created with the `<table>` tag to organize data into rows and columns. Within the table, `<tr>` defines a row, `<th>` defines a header cell, and `<td>` defines a data cell; `<thead>`, `<tbody>`, and `<tfoot>` group the header content, the data body, and the footer respectively, while `<caption>` adds a title/caption for the table and is placed right after `<table>`. The `colspan` attribute merges a cell across multiple columns (column merging), while `rowspan` merges a cell across multiple rows (row merging).

# Trang 9 — Forms in HTML

## In an HTML form, how does the `radio` input type differ from the `checkbox` type?

The `radio` input type lets you choose one out of many options (a single choice); for example, gender-selection radios all carry `name="gender"`, so only one value can be selected. The `checkbox` input type lets you choose multiple options at the same time; for example, hobby checkboxes all with `name="hobby"` can have many items ticked. Both are types of the `<input>` tag — the most widely used form element, alongside `text`, `email`, `password`, `number`, `date`, `file`, `submit`, and `reset`.

# Trang 10 — HTML APIs

## How do `localStorage` and `sessionStorage` differ?

Both are browser-side data storage APIs with operations such as `setItem`, `getItem`, `removeItem`, and `clear`. The difference is that `localStorage` stores data with no expiry (stored permanently), suitable for storing user preferences, theme, and language. By contrast, `sessionStorage` is like `localStorage`, but the data is deleted when the tab closes, so it suits data that only lives for the current session, such as a shopping cart. The page also notes that some APIs need HTTPS to work correctly.

# Trang 11 — Semantic HTML Elements

## What are semantic elements in HTML, and what benefits do they bring compared with using only `<div>`?

Semantic elements clearly describe their meaning to both the browser and the developer, for example `<header>` for introductory/navigation content, `<nav>` for a set of navigation links, `<main>` for the main content (unique to the page), `<section>` for a thematic section of content, `<article>` for independent content, and `<footer>` for the closing part. Using semantic elements improves accessibility (screen readers, assistive technologies), gives better SEO because search engines understand the content, and makes code cleaner, easier to read, and easier to maintain. The old approach of using only `<div>` with classes such as `class="header"` does not carry that meaning.
