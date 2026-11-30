# **React Components – Structured Notes**

React.js | Fundamentals | Future Reference

# **1. What are Components in React?**

A **Component** is a reusable, independent piece of UI (User Interface) in a React application.

Components help divide a large application into smaller, manageable parts.

For example, a website can have:

- Navbar
- Header
- Sidebar
- Card
- Footer
- Button

Each of these can be created as a separate React component.

[Simple Tutorial to build your first React.js application! | by Dharshiniselvaraj | Medium](https://images.openai.com/static-rsc-4/H2oHH3DOZo7M6C-0lh1SoGmonq9OD--7k6gtWYrxVqGh-H2NjAIxQy95oxbaCahDr1TU8kFPdtLdMKu5PdEwivdDGVOORm78S0U7iV8SM_FwrenEFn3VMZfEjO4RBxeTzinUGURWvitWh4zrQ5r1TpplxNJlrAIVXIbPX6wg8kw?purpose=inline)

[medium.com](https://medium.com/%40dharshiniselvaraj12122003/simple-tutorial-to-build-your-first-react-js-application-3995b3d912ed?utm_source=chatgpt.com)

**Example:**

```
function Welcome() {
  return <h1>Welcome to React!</h1>;
}

export default Welcome;
```

Here:

- `Welcome` is a component.
- `function` defines the component.
- `return` specifies the UI.
- JSX describes what should be displayed.

# **2. Why Do We Use Components?**

1. **Reusability:** Write once and use multiple times.
2. **Maintainability:** Easier to manage code.
3. **Readability:** Keeps code clean and organized.
4. **Modularity:** Divides applications into smaller pieces.
5. **Scalability:** Makes large applications easier to develop.

# **3. Types of Components**

React components are commonly discussed in two categories:

## **A. Functional Components**

Functional components are JavaScript functions that return JSX.

They are the standard way to write components in modern React.

**Example:**

```
function Header() {
  return (
    <div>
      <h1>My Website</h1>
    </div>
  );
}

export default Header;
```

**Arrow Function Component:**

```
const Header = () => {
  return <h1>My Website</h1>;
};

export default Header;
```

## **B. Class Components**

Class components use JavaScript classes and extend `React.Component`.

They were widely used before Hooks were introduced.

**Example:**

```
import React, { Component } from 'react';

class Header extends Component {
  render() {
    return <h1>My Website</h1>;
  }
}

export default Header;
```

**Important:** Modern React development generally prefers functional components with Hooks.

# **4. How to Create and Use Components**

Let's create a simple React project.

**Project Structure:**

```
src/
│
├── Components/
│   ├── Navbar.jsx
│   ├── Header.jsx
│   ├── Card.jsx
│   └── Footer.jsx
│
├── App.jsx
└── main.jsx
```

### **Step 1: Create Navbar.jsx**

```
const Navbar = () => {
  return <h2>This is Navbar</h2>;
};

export default Navbar;
```

### **Step 2: Create Header.jsx**

```
const Header = () => {
  return <h1>This is Header</h1>;
};

export default Header;
```

### **Step 3: Create Card.jsx**

```
const Card = () => {
  return <div>This is Card</div>;
};

export default Card;
```

### **Step 4: Import Components in App.jsx**

```
import Navbar from './Components/Navbar';
import Header from './Components/Header';
import Card from './Components/Card';

function App() {
  return (
    <>
      <Navbar />
      <Header />
      <Card />
    </>
  );
}

export default App;
```

**Output:**

**This is Navbar**

**This is Header**

**This is Card**

# **5. Component Reusability**

One of the biggest advantages of React is component reusability.

We can create one component and use it multiple times.

**Example: Card.jsx**

```
const Card = () => {
  return (
    <div className="card">
      <h2>Product Name</h2>
      <p>This is a product card.</p>
    </div>
  );
};

export default Card;
```

**App.jsx**

```
import Card from './Components/Card';

function App() {
  return (
    <>
      <Card />
      <Card />
      <Card />
    </>
  );
}

export default App;
```

Here, the same Card component is reused three times.

# **6. Props in Components**

**Props (Properties)** allow us to pass data from a parent component to a child component.

For example, we can use one Card component to display different products.

**Card.jsx**

```
const Card = (props) => {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>{props.price}</p>
    </div>
  );
};

export default Card;
```

**App.jsx**

```
import Card from './Components/Card';

function App() {
  return (
    <>
      <Card name="Laptop" price="50000" />
      <Card name="Mobile" price="20000" />
      <Card name="Tablet" price="15000" />
    </>
  );
}

export default App;
```

**Output:**

**Laptop**

**₹50,000**

**Mobile**

**₹20,000**

**Tablet**

**₹15,000**

### **Props Important Points**

- Props are passed from parent to child.
- Props are read-only.
- Props make components reusable.
- Props can contain strings, numbers, arrays, objects, functions, and more.

# **7. Component Composition**

Component composition means using smaller components inside larger components to build a complete UI.

Example:

```
function Navbar() {
  return <h2>Navbar</h2>;
}

function Footer() {
  return <h2>Footer</h2>;
}

function App() {
  return (
    <>
      <Navbar />

      <main>
        <h1>Main Content</h1>
      </main>

      <Footer />
    </>
  );
}
```

Here, App is composed of Navbar, Main Content, and Footer.

# **8. Rules of React Components**

1. Component names must start with an uppercase letter.
2. A component should return valid React content.
3. JSX must have one enclosing parent (or use a Fragment).
4. Components should be imported before being used when they are defined in separate files.
5. Use `export` to share components between files.
6. Use `import` to access exported components.
7. Keep components focused on clear responsibilities.
8. Never call Hooks conditionally or inside loops.

# **9. Difference Between Component and Element**

| Component                           | Element                         |
| ----------------------------------- | ------------------------------- |
| A function or class that defines UI | A description of what to render |
| Can contain logic                   | Represents UI output            |
| Can receive props                   | Can have props                  |
| Example: `Header`                   | Example: `<Header />`           |

Example:

```
function Header() {
  return <h1>Hello</h1>;
}

const element = <Header />;
```

Here:

- `Header` is the component.
- `<Header />` is a JSX element representing that component.

# **10. Components vs Props vs State**

| Concept    | Meaning                                          |
| ---------- | ------------------------------------------------ |
| Components | Reusable UI building blocks                      |
| Props      | Data passed from parent to child                 |
| State      | Data managed within a component                  |
| JSX        | Syntax used to describe UI                       |
| Hooks      | Functions that let components use React features |

