Bilkul! Aaj hum React ke **Props ko Basic se Advanced level tak** samjhenge, aur har concept ko ek hi practical example se samjhenge: **Card Component**.

Humare paas sirf 2 files hongi:

1. `App.jsx` – Parent Component
2. `Card.jsx` – Child Component

Main Hinglish mein explain karunga, taaki concept bhi clear ho aur code bhi samajh aaye.

# **1. Sabse pehle samjho Props kya hote hain?**

**Props ka full form hai Properties.**

React mein Props ka use ek component se doosre component mein data bhejne ke liye hota hai.

Example: Maan lo tumhare paas ek Card component hai. Tum usmein alag-alag students ki information show karna chahte ho.

**Card 1**

[24 Gemini-Prompts für realistische professionelle Fotos](https://images.openai.com/static-rsc-4/Y5_yV4ioUyHOwJTcVTO081r7u5415FJgqD80vLRDqoFIV6gl0jlRqyHhvTNiYM-oodh2rt1Ww0T3v-MoTjHkrGWaLlgI35pJJQOpFBzQpNp6AVYte9atD6DEL8dGkjl3ia7jPnDORPHX41Ouhdr2eaT1-mL9omybUE37C2LAUoY?purpose=inline)

**Rahul Sharma**

Frontend Developer

Active

**Card 2**

[Bachelor of Science - Chemistry major - RMIT University](https://images.openai.com/static-rsc-4/P1j2m-VgJ9pTbzimuo_Kf-2_5N72UmWpovDvsCOqFuKZyd1wnqgewAciGV0bnuf3V24z1deWy5093QfyBipR-qX6frUQVmhkEk96Mn75_ZU8lPthxurtR620F2cXs6riYQfXfQKCEFr1CmzeO4X7W3rr2R0_vT9LikZxghBO9AI?purpose=inline)

**Priya Singh**

UI Designer

Active

Ab socho, kya hum Rahul aur Priya ke liye alag-alag components banayenge?

Nahi!

Hum ek hi Card component banayenge aur Props ki help se usmein different data bhejenge.

# **2. Basic Level – First Props Example**

**File 1: Card.jsx**

```
function Card(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>{props.role}</p>
    </div>
  );
}

export default Card;
```

Yahan kya ho raha hai?

- `Card` ek component hai.
- `props` ek object hai.
- `props.name` se name access kar rahe hain.
- `props.role` se role access kar rahe hain.

**File 2: App.jsx**

```
import Card from "./Card";

function App() {
  return (
    <div>
      <Card name="Rahul" role="Developer" />

      <Card name="Priya" role="Designer" />

      <Card name="Aman" role="Student" />
    </div>
  );
}

export default App;
```

**Output:**

**Rahul**

Developer

**Priya**

Designer

**Aman**

Student

**Important baat:**

```
<Card name="Rahul" role="Developer" />
```

Yahan `name` aur `role` Props hain.

Aur `Rahul` aur `Developer` unki values hain.

# **3. Props Destructuring**

Abhi humne likha:

```
function Card(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>{props.role}</p>
    </div>
  );
}
```

Lekin React mein ek aur clean method hai jise Destructuring kehte hain.

**Card.jsx**

```
function Card({ name, role }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{role}</p>
    </div>
  );
}

export default Card;
```

Dekho difference:

| Normal Props  | Destructuring |
| ------------- | ------------- |
| `props.name`  | `name`        |
| `props.role`  | `role`        |
| Thoda lengthy | Clean code    |

Dono ka result same hai.

**Professional React code mein destructuring bahut commonly use hoti hai.**

# **4. Different Data Types as Props**

Props mein sirf strings nahi, balki numbers, booleans, arrays aur objects bhi pass kar sakte ho.

**App.jsx**

```
import Card from "./Card";

function App() {
  return (
    <div>
      <Card
        name="Rahul"
        age={22}
        isActive={true}
        skills={["HTML", "CSS", "React"]}
        user={{
          city: "Delhi",
          country: "India"
        }}
      />
    </div>
  );
}

export default App;
```

**Card.jsx**

```
function Card({
  name,
  age,
  isActive,
  skills,
  user
}) {
  return (
    <div>
      <h2>{name}</h2>

      <p>Age: {age}</p>

      <p>
        Status: {isActive ? "Active" : "Inactive"}
      </p>

      <p>City: {user.city}</p>

      <h4>Skills:</h4>

      {skills.map((skill, index) => (
        <p key={index}>{skill}</p>
      ))}
    </div>
  );
}

export default Card;
```

**Yahan kya seekha?**

| Data type | Syntax                     |
| --------- | -------------------------- |
| String    | `name="Rahul"`             |
| Number    | `age={22}`                 |
| Boolean   | `isActive={true}`          |
| Array     | `skills={["HTML", "CSS"]}` |
| Object    | `user={{city: "Delhi"}}`   |

Yaad rakho: JSX mein JavaScript values pass karne ke liye `{}` use karte hain.

# **5. Default Props**

Maan lo tumne Card mein name pass hi nahi kiya.

```
<Card role="Developer" />
```

Toh name undefined ho jayega.

Is problem ko solve karne ke liye Default Values use kar sakte hain.

**Card.jsx**

```
function Card({
  name = "Guest User",
  role = "Not Available"
}) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{role}</p>
    </div>
  );
}

export default Card;
```

Ab agar tum name pass nahi karoge, toh automatically `Guest User` show hoga.

**App.jsx**

```
<Card />
```

Output:

```
Guest User
Not Available
```

Note: Default values tabhi apply hoti hain jab prop `undefined` ho. `null` pass karne par default apply nahi hota.

# **6. Conditional Rendering with Props**

Ab maan lo tumhare Card mein Active aur Inactive status show karna hai.

**App.jsx**

```
<Card name="Rahul" isActive={true} />

<Card name="Priya" isActive={false} />
```

**Card.jsx**

```
function Card({ name, isActive }) {
  return (
    <div>
      <h2>{name}</h2>

      {isActive ? (
        <p>Active User</p>
      ) : (
        <p>Inactive User</p>
      )}
    </div>
  );
}

export default Card;
```

Yahan humne Ternary Operator use kiya hai.

```
condition ? true : false
```

Agar `isActive` true hai toh Active User show hoga, otherwise Inactive User.

# **7. Props with Button Click**

Maan lo Card ke andar ek button hai aur tum chahte ho ki button click hone par Parent Component mein function execute ho.

Iske liye hum function ko bhi Props ki tarah pass kar sakte hain.

**App.jsx**

```
import Card from "./Card";

function App() {

  function handleClick() {
    alert("Button clicked!");
  }

  return (
    <div>
      <Card
        name="Rahul"
        onButtonClick={handleClick}
      />
    </div>
  );
}

export default App;
```

**Card.jsx**

```
function Card({ name, onButtonClick }) {
  return (
    <div>
      <h2>{name}</h2>

      <button onClick={onButtonClick}>
        Click Me
      </button>
    </div>
  );
}

export default Card;
```

**Yahan important concept:**

- Function `App.jsx` mein create hua.
- Function `Card.jsx` ko Props ke through mila.
- Button click hone par Parent ka function execute hua.

Isse kehte hain **Function Props** ya Callback Props.

# **8. Props with CSS Class**

Ab maan lo tumhare paas 3 cards hain aur teeno ka background different hona chahiye.

**App.jsx**

```
<Card name="Rahul" color="red" />

<Card name="Priya" color="blue" />

<Card name="Aman" color="green" />
```

**Card.jsx**

```
function Card({ name, color }) {
  return (
    <div
      style={{
        backgroundColor: color,
        padding: "20px",
        margin: "10px",
        color: "white"
      }}
    >
      <h2>{name}</h2>
    </div>
  );
}

export default Card;
```

Yahan humne Inline Styling mein Props use kiye hain.

`color` ki value har Card ke liye different hogi.

# **9. Advanced – Props Drilling**

Maan lo tumhare paas Parent, Child aur Grandchild components hain.

```
App.jsx
   |
   v
Parent
   |
   v
Child
   |
   v
Card
```

App se data Card tak bhejna hai, lekin beech mein Parent aur Child bhi hain.

Is process ko Props Drilling kehte hain.

Example:

**App.jsx**

```
import Card from "./Card";

function App() {
  const userName = "Rahul";

  return (
    <Parent name={userName} />
  );
}

function Parent({ name }) {
  return <Child name={name} />;
}

function Child({ name }) {
  return <Card name={name} />;
}

export default App;
```

**Card.jsx**

```
function Card({ name }) {
  return (
    <div>
      <h2>Hello {name}</h2>
    </div>
  );
}

export default Card;
```

Problem kya hai?

Parent aur Child ko data ki zarurat nahi thi, phir bhi unhe Props forward karne pade.

Bade applications mein is problem ko solve karne ke liye Context API use kar sakte hain.

# **10. Advanced – Props Spread Operator**

Maan lo tumhare paas bahut saari properties hain.

```
<Card
  name="Rahul"
  age={22}
  role="Developer"
  city="Delhi"
/>
```

Tum in sabhi properties ko ek object mein rakh sakte ho.

**App.jsx**

```
const user = {
  name: "Rahul",
  age: 22,
  role: "Developer",
  city: "Delhi"
};

function App() {
  return <Card {...user} />;
}
```

**Card.jsx**

```
function Card({ name, age, role, city }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{age}</p>
      <p>{role}</p>
      <p>{city}</p>
    </div>
  );
}

export default Card;
```

`...user` ko Spread Operator kehte hain.

Ye object ki properties ko individual Props ke roop mein pass kar deta hai.

# **11. Advanced – Children Props**

Ye React ka bahut important concept hai.

Maan lo tum chahte ho ki Card ke andar jo bhi content likho, woh Card component ke andar show ho.

**App.jsx**

```
import Card from "./Card";

function App() {
  return (
    <Card>
      <h2>Rahul Sharma</h2>
      <p>Frontend Developer</p>
      <button>View Profile</button>
    </Card>
  );
}

export default App;
```

**Card.jsx**

```
function Card({ children }) {
  return (
    <div className="card">
      {children}
    </div>
  );
}

export default Card;
```

Output:

## **Rahul Sharma**

Frontend Developer

View Profile

Yahan `children` ek special prop hai.

Iske andar woh content aata hai jo tum opening aur closing component tags ke beech likhte ho.

# **12. Props vs State – Important Difference**

Beginners ke liye ye samajhna bahut zaroori hai.

| Props                      | State                                |
| -------------------------- | ------------------------------------ |
| Parent se data milta hai   | Component apna data manage karta hai |
| Read-only hota hai         | Setter se update kar sakte hain      |
| Data receive karne ke liye | Data manage karne ke liye            |
| Parent control karta hai   | Component manage karta hai           |

Example:

```
function Card({ name }) {
  const [likes, setLikes] = useState(0);

  return (
    <div>
      <h2>{name}</h2>

      <p>Likes: {likes}</p>

      <button onClick={() => setLikes(likes + 1)}>
        Like
      </button>
    </div>
  );
}
```

Yahan:

- `name` Props hai.
- `likes` State hai.
- `setLikes` State update karta hai.

Import bhi karna hoga:

```
import { useState } from "react";
```

**Golden Rule:** Props ko directly modify nahi karna chahiye. Agar data change karna hai toh State ya Parent ke callback ka use karo.

# **13. Complete Practical Project – Reusable Profile Cards**

Ab saare important concepts ko ek hi practical example mein combine karte hain.

**App.jsx**

```

import Card from "./Card";

function App() {

  const users = [
    {
      id: 1,
      name: "Rahul Sharma",
      role: "Frontend Developer",
      age: 22,
      isActive: true,
      skills: ["HTML", "CSS", "React"]
    },
    {
      id: 2,
      name: "Priya Singh",
      role: "UI Designer",
      age: 21,
      isActive: false,
      skills: ["Figma", "CSS", "Design"]
    },
    {
      id: 3,
      name: "Aman Kumar",
      role: "Backend Developer",
      age: 23,
      isActive: true,
      skills: ["Node.js", "MongoDB", "Express"]
    }
  ];

  return (
    <div>
      <h1>Our Team</h1>

      {users.map((user) => (
        <Card
          key={user.id}
          name={user.name}
          role={user.role}
          age={user.age}
          isActive={user.isActive}
          skills={user.skills}
        />
      ))}
    </div>
  );
}

export default App;

```

**Card.jsx**

```

function Card({
  name,
  role,
  age,
  isActive,
  skills
}) {

  return (
    <div className="card">

      <h2>{name}</h2>

      <h4>{role}</h4>

      <p>Age: {age}</p>

      <p>
        Status: {isActive ? "Active" : "Inactive"}
      </p>

      <h4>Skills:</h4>

      {skills.map((skill, index) => (
        <span key={index}>
          {skill}{" "}
        </span>
      ))}

    </div>
  );
}

export default Card;

```
