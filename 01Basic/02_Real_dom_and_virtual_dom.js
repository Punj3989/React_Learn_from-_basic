# **9. Real DOM vs Virtual DOM in React**

## **9.1 What is DOM?**

**DOM (Document Object Model)** is a programming interface that represents an HTML document as a tree structure of objects.

The browser uses the DOM to display and update webpage content.

Example HTML:

```
<div>
  <h1>Hello React</h1>
  <p>Welcome to my website</p>
</div>
```

DOM Tree:

**document**

**html**

**div**

h1

Hello React

p

Welcome...

## **9.2 What is Real DOM?**

**Real DOM** is the actual DOM tree maintained by the browser.

It represents the webpage's structure, content, and elements.

### **Features of Real DOM**

1. Maintained by the browser.
2. Represents actual HTML elements.
3. Updates the webpage when DOM changes are made.
4. Direct DOM manipulation is possible using JavaScript.
5. Updating DOM can require browser layout and painting work.

Example:

```
<h1 id="heading">Hello</h1>
```

JavaScript:

```
document.getElementById("heading").innerText =
  "Hello React";
```

Here, JavaScript directly changes the actual DOM element.

## **9.3 What is Virtual DOM?**

**Virtual DOM** is a lightweight, in-memory representation of the UI that React uses to calculate changes before updating the actual DOM.

React uses this representation to determine what needs to change in the browser.

### **Features of Virtual DOM**

1. It is maintained by React.
2. It represents the UI in memory.
3. React compares UI representations during updates.
4. It helps identify necessary DOM changes.
5. React commits the required updates to the Real DOM.

Example:

```
function App() {
  return <h1>Hello React</h1>;
}
```

React creates an internal representation of this UI and uses it during rendering and updates.

## **9.4 How Virtual DOM Works**

React generally follows these steps when UI updates occur:

**1. Initial Render**

React creates the initial UI representation.

**2. State or Props Change**

An update triggers a new render.

**3. Reconciliation**

React compares the previous and new UI representations.

**4. DOM Update**

React commits necessary changes to the Real DOM.

**5. Updated UI**

The browser displays the updated interface.

**Important terms:**

- **Reconciliation:** Process React uses to determine what changed in the UI.
- **Diffing:** Comparing previous and new UI representations.
- **Commit Phase:** React applies necessary changes to the host environment, such as the browser DOM.

## **9.5 Real DOM vs Virtual DOM**

| Real DOM                                    | Virtual DOM                       |
| ------------------------------------------- | --------------------------------- |
| Maintained by browser                       | Managed by React                  |
| Actual document structure                   | In-memory UI representation       |
| Represents real HTML elements               | Represents UI elements            |
| Direct DOM manipulation is possible         | Updated through React rendering   |
| DOM changes can trigger layout and painting | Helps calculate required updates  |
| Used by browsers                            | Used by React's rendering process |

## **9.6 Example: Counter Application**

```
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Count: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default Counter;
```

**What happens when we click Increase?**

1. Initially, count is `0`.
2. User clicks the button.
3. `setCount()` updates the state.
4. React renders the component again.
5. React reconciles the new UI with the previous UI.
6. React updates the necessary DOM content.
7. Browser displays the new count.

## **9.7 Advantages of Virtual DOM**

- Helps React efficiently manage UI updates.
- Avoids unnecessary DOM updates when possible.
- Provides a declarative approach to UI development.
- Makes UI updates easier to reason about.
- Supports React's reconciliation process.

