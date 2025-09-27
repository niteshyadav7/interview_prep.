// ===============================
// React Components Complete Notes (Page:138 slide)
// ===============================

// 📌 React Component
// Component ek JS function hota hai jo React elements return karta hai (usually JSX ke form me).
// Component = ek blueprint/template UI ka.

function Button() {
  return <button>Click Me</button>;
}

// ===============================
// 📌 Component Instances
// Jab bhi hum ek component use karte hain, React ek "instance" banata hai.
// Har baar call karne par ek naya instance create hota hai.
// Instance apna khud ka state, props aur lifecycle rakhta hai.
// Example: agar <Button /> teen jagah use kiya hai → 3 instances banenge.

function App() {
  return (
    <>
      <Button />
      <Button />
      <Button />
    </>
  );
}
// Yaha 3 Button instances hain → React 3 baar Button() call karega.

// ===============================
// 📌 React Elements
// JSX → internally React.createElement() calls me convert hota hai.
// Har component instance ek ya multiple React elements return karta hai.
// React Element ek immutable JS object hota hai jo UI ka structure describe karta hai.

const element = <h1>Hello React</h1>;
// internally banega:
const elementAlt = React.createElement("h1", null, "Hello React");

// ===============================
// 📌 From React Elements → DOM Elements
// React Element khud DOM me render nahi hota.
// React element → DOM element me convert hota hai → Browser paint karta hai.
// DOM element hi final visual representation hota hai.

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
// App → Elements → DOM me convert hoke browser me dikhte hain.

// ===============================
// 📊 React Flow Diagram (Text based)
// ===============================
//
//   Component (JS function / blueprint)
//              │
//              ▼
//   +-----------------+
//   | Component Call  |  → Har baar use hoga
//   +-----------------+    ek naya INSTANCE banega
//              │
//              ▼
//   Component Instances (living copies)
//   - apna state, props, lifecycle
//              │
//              ▼
//   React Elements (Immutable JS Objects)
//   - JSX => React.createElement(...) => Object
//              │
//              ▼
//   DOM Elements (Browser Rendered)
//   - Final visible UI (HTML in DOM)
//
// ===============================
// Example Flow:
//
//   function Button() { return <button>Click Me</button>; }
//
//   <Button />  <Button />  <Button />
//       │          │           │
//       ▼          ▼           ▼
//   Instance1   Instance2   Instance3
//       │          │           │
//       ▼          ▼           ▼
//   React Element Objects
//       │
//       ▼
//   Browser DOM (3 <button> rendered)

// ===============================
// 🔑 Key Takeaways
// 1. Component = JS function jo UI ka blueprint deta hai.
// 2. Instance = har baar use hone par ek living copy, apna state/props ke sath.
// 3. React Element = Immutable JS object (UI structure).
// 4. DOM Element = Final output jo browser me dikhai deta hai.

// 📌  Different Ways to Create Component Instances
//
// 1. ✅ JSX (Preferred)
//    <Button />
//
// 2. ⚙️ React.createElement()
//    React.createElement(Button, { prop1: "value" })
//
// 3. ❌ Direct Function Call
//    Button()
//    - Hooks & lifecycle break
//    - DevTools me component dikhai nahi deta
//    - Multiple instances alag state maintain nahi karte

// ===============================
// JSX
<Counter value={23} />;
// _owner me parent fiber hoga, type = Counter, props = {value: 23}

// Direct call
Counter({ value: 23 });
// Ye bas normal function call hai → React fiber chain me register nahi,
// _owner me kuch proper fiber link nahi, DevTools me component nahi dikhega.

// 📌 JSX vs Direct Function Call Demo (Counter Example)
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  console.log("Rendered Counter with count:", count);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}

function Demo() {
  return (
    <div>
      <h2>✅ Proper JSX Instances</h2>
      <Counter /> {/* Independent instance */}
      <Counter /> {/* Independent instance */}
      <Counter /> {/* Independent instance */}
      <h2>⚠️ Direct Function Calls</h2>
      {Counter()} {/* All share same state */}
      {Counter()}
      {Counter()}
    </div>
  );
}

// ===============================
// 📌 9. Key Differences (JSX vs Direct Call)
// | Feature                  | <Counter />          | {Counter()}           |
// |---------------------------|--------------------|---------------------|
// | Component Instance        | ✅ Yes             | ❌ No               |
// | Independent State         | ✅ Yes             | ❌ No               |
// | DevTools Visibility       | ✅ Shows component | ❌ Only DOM elements|
// | Hooks Safe?               | ✅ Yes             | ⚠️ Risky             |
// | Lifecycle Support         | ✅ Yes             | ❌ No               |

// ===============================
// 🔑 10. Key Takeaways
// 1. Component = JS function jo UI ka blueprint deta hai.
// 2. Instance = Har <Component /> ek alag living copy hota hai.
// 3. React Element = Immutable JS object (UI structure).
// 4. DOM Element = Final HTML jo browser me dikhai deta hai.
// 5. Always prefer JSX (<Component />) over direct function calls.
// 6. Direct calls work in simple cases, but break hooks, lifecycle & DevTools visibility.

// How Rendering Works (Page:144 slide)
// ===============================
// Rendering Phase (Page:149 slide)
// https://www.angularminds.com/blog/how-virtual-dom-works
// https://blog.logrocket.com/the-virtual-dom-react/
// ===============================
// Commit Phase (Page:160 slide)
// How diffing works (Page:164 slide)
