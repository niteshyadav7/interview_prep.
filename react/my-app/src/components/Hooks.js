import { useReducer } from "react";
const initialState = { count: 0, text: "" };

function reducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return { ...state, count: state.count + 1 };
    case "SET_TEXT":
      return { ...state, text: action.payload };
    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <h1>Count: {state.count}</h1>
      <h2>Text: {state.text}</h2>
      <button onClick={() => dispatch({ type: "INCREMENT" })}>+</button>
      <input
        value={state.text}
        onChange={(e) =>
          dispatch({ type: "SET_TEXT", payload: e.target.value })
        }
      />
    </div>
  );
}

export default Counter;