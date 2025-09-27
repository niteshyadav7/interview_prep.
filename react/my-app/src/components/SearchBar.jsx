import { useState } from "react";

const SearchBar = function () {
  const [counter, setCounter] = useState(0);
  return (
    <div>
      <button onClick={() => setCounter(counter + 1)}>{counter}</button>
    </div>
  );
};
export default SearchBar;
