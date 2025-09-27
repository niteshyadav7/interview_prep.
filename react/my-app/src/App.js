// import { useState } from "react";

import { useState } from "react";
import SearchBar from "./components/SearchBar";
import ProfileBar from "./components/ProfileBar";
import Counter from "./components/Hooks";

// function SearchBar() {
//   const [text, setText] = useState("");
//   const [value, setValue] = useState("");
//   const [counter, setCounter] = useState(0);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setValue(text);
//   };

//   return (
//     <div style={{ border: "2px solid blue", padding: "10px", margin: "5px" }}>
//       <h3>🔍 SearchBar Component</h3>
//       <form onSubmit={handleSubmit}>
//         <input
//           placeholder="Type here..."
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//         />
//         <p>
//           You typed: {text} {value}
//         </p>
//       </form>
//       <button onClick={() => setCounter(counter + 1)}>{counter}</button>
//     </div>
//   );
// }

// function ProfileMenu() {
//   const [open, setOpen] = useState(false);

//   return (
//     <div style={{ border: "2px solid green", padding: "10px", margin: "5px" }}>
//       <h3>👤 ProfileMenu Component</h3>
//       <button onClick={() => setOpen(!open)}>
//         {open ? "Close Menu" : "Open Menu"}
//       </button>
//       {open && <p>Menu Content Here...</p>}
//     </div>
//   );
// }

// export default function App() {
//   const [showSearch, setShowSearch] = useState(true);

//   return (
//     <div>
//       <button onClick={() => setShowSearch(!showSearch)}>
//         Toggle Component
//       </button>

//       {/* Same position but different element */}
//       {showSearch ? <SearchBar /> : <ProfileMenu />}
//     </div>
//   );
// }

// import { useState } from "react";

// function UserCard({ name, age }) {
//   return (
//     <div style={{ border: "2px solid purple", padding: "10px", margin: "5px" }}>
//       <h3>👤 User Card</h3>
//       <p>Name: {name}</p>
//       <p>Age: {age}</p>
//     </div>
//   );
// }

// export default function App() {
//   const [showFirst, setShowFirst] = useState(true);

//   return (
//     <div>
//       <button onClick={() => setShowFirst(!showFirst)}>Toggle User</button>

//       {/* Same type (UserCard), but props change */}
//       {showFirst ? (
//         <UserCard name="Amit" age={25} />
//       ) : (
//         <UserCard name="Sita" age={30} />
//       )}
//     </div>
//   );
// }

// export default function App() {
//   const [toggle, setToggle] = useState(true);
//   return (
//     <>
//       <button onClick={() => setToggle(!toggle)}>Toggle Component</button>
//       {toggle ? <SearchBar /> : <ProfileBar />}
//     </>
//   );
// }

// function Question() {
//   return (
//     <>
//       <p>Hello World!</p>
//     </>
//   );
// }

function App() {
  return (
    <>
      {/* <Question key={1} />
      <Question key={2} />
      <Question key={3} /> */}
      <Counter />
    </>
  );
}
export default App;
