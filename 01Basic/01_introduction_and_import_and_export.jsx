# **React Overview and Import & Export — Structured Notes**

React.js | Study Notes | Future Reference

These notes cover the fundamentals of React, its working principles, project structure, and JavaScript import/export concepts used in React applications.

# **1. React Overview**

## **1.1 What is React?**

- React is a **JavaScript library** used to build user interfaces (UI).
- Developed and maintained by Meta (Facebook originally).
- Mainly used for building single-page applications (SPA).
- React follows a component-based architecture.
- It allows developers to create reusable UI components.

**Example:** Building a website using reusable components like Navbar, Header, Sidebar, Footer, and Cards.

## **1.2 Features of React**

| Feature           | Description                                        |
| ----------------- | -------------------------------------------------- |
| Component-Based   | UI is divided into reusable components.            |
| JSX               | Allows writing HTML-like syntax inside JavaScript. |
| Virtual DOM       | Helps update the UI efficiently.                   |
| One-Way Data Flow | Data generally flows from parent to child.         |
| Reusability       | Components can be reused across applications.      |
| Declarative UI    | Describe what the UI should look like.             |
| Hooks             | Allow functional components to use React features. |

## **1.3 How React Works**

**React Components**

Navbar, Header, Main, Footer

**JSX**

UI structure written inside JavaScript

**React Rendering**

React calculates necessary UI updates

**Browser UI**

Updated user interface

## **1.4 What are Components?**

Components are independent and reusable pieces of UI.

Example:

```
function Welcome() {
  return <h1>Welcome to React!</h1>;
}

export default Welcome;
```

**Important points:**

- Component names must start with an uppercase letter.
- Components return JSX.
- Components can be reused.
- Components can receive data through props.

## **1.5 Types of Components**

Modern React primarily uses functional components.

**Functional Component**

```
function Header() {
  return <h1>My Website</h1>;
}

export default Header;
```

**Arrow Function Component**

```
const Header = () => {
  return <h1>My Website</h1>;
};

export default Header;
```

# **2. JSX (JavaScript XML)**

JSX allows us to write HTML-like code inside JavaScript.

Example:

```
const element = <h1>Hello React!</h1>;
```

### **JSX Rules**

1. Return a single parent element.
2. Use `className` instead of `class`.
3. Close all tags.
4. Use `{}` to write JavaScript expressions.
5. Use camelCase for most event handlers.

Example:

```
function App() {
  const name = "React";

  return (
    <div className="container">
      <h1>Hello {name}</h1>
    </div>
  );
}
```

# **3. Import & Export in JavaScript and React**

Import and Export are used to share code between different files.

For example:

- Create a Navbar component in one file.
- Export that component.
- Import it into App.jsx.
- Display it inside the application.

## **3.1 What is Export?**

`export` makes variables, functions, or components available to other files.

There are two main types:

### **A. Default Export**

- A file can have only one default export.
- Import it without curly braces `{}`.
- You can choose any valid local import name.

**Example: Header.jsx**

```
function Header() {
  return <h1>Welcome</h1>;
}

export default Header;
```

**Import: App.jsx**

```
import Header from "./Header";

function App() {
  return <Header />;
}

export default App;
```

### **B. Named Export**

- A file can have multiple named exports.
- Import using curly braces `{}`.
- Imported names must match exported names unless aliased.

**Example: utils.js**

```
export const name = "React";

export function greet() {
  return "Hello World";
}

export const age = 2026;
```

**Import: App.jsx**

```
import { name, greet, age } from "./utils";

function App() {
  return (
    <div>
      <h1>{name}</h1>
      <p>{greet()}</p>
      <p>{age}</p>
    </div>
  );
}

export default App;
```

## **3.2 Difference Between Default and Named Export**

| Default Export             | Named Export               |
| -------------------------- | -------------------------- |
| One per module             | Multiple per module        |
| No `{}` while importing    | Uses `{}`                  |
| Import name can be changed | Name must match by default |
| `export default Header`    | `export { Header }`        |

## **3.3 Renaming Imports (Alias)**

We can rename named imports using `as`.

```
import { greet as sayHello } from "./utils";

console.log(sayHello());
```

## **3.4 Importing Multiple Named Exports**

```
import { name, age, greet } from "./utils";
```

## **3.5 Import Everything Using&#x20;**`*`

We can import all named exports as one object.

```
import * as Utils from "./utils";

console.log(Utils.name);
console.log(Utils.age);
console.log(Utils.greet());
```

## **3.6 Re-exporting**

We can export something from another file.

```
export { default as Header } from "./Header";

export { greet, name } from "./utils";
```

This is commonly used in a central `index.js` file.

# **4. Import & Export in React Components**

Let's understand how components communicate through files.

**Project Structure**

```
src/
│
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│
├── App.jsx
└── main.jsx
```

**Header.jsx**

```
function Header() {
  return <h1>React Application</h1>;
}

export default Header;
```

**Footer.jsx**

```
export function Footer() {
  return <h3>Copyright 2026</h3>;
}
```

**App.jsx**

```
import Header from "./components/Header";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Footer />
    </>
  );
}

export default App;
```

# **5. Common Import Syntax**

| Syntax                                        | Purpose                                                     |
| --------------------------------------------- | ----------------------------------------------------------- |
| `import Header from "./Header"`               | Default import                                              |
| `import { Header } from "./Header"`           | Named import                                                |
| `import { Header as Navbar } from "./Header"` | Alias import                                                |
| `import * as Utils from "./utils"`            | Import all named exports                                    |
| `import "./style.css"`                        | Import CSS file                                             |
| `import React from "react"`                   | Import React default export (legacy/common in older setups) |
| `import { useState } from "react"`            | Import a named React Hook                                   |

# **6. Important Things to Remember**

- `export` shares code between files.
- `import` brings code into another file.
- Default export does not require curly braces.
- Named export requires curly braces.
- One file can contain multiple named exports.
- One file can contain only one default export.
- Import paths are relative to the current file when using `./` or `../`.
- File and folder names should match their import paths, including capitalization where the filesystem is case-sensitive.
- React components are generally exported to reuse them in other components.

# **7. Quick Revision**

**React Fundamentals**

- React = JavaScript UI library.
- JSX = HTML-like syntax in JavaScript.
- Component = Reusable UI block.
- Props = Data passed from parent to child.
- State = Component-managed data.
- Virtual DOM = React's UI representation used in reconciliation.

**Import & Export**

- `export default` = Single default export.
- `export` = Named export.
- `import Component from` = Default import.
- `import { Component } from` = Named import.
- `as` = Rename imported/exported identifier.
- `* as` = Import all named exports as an object.

