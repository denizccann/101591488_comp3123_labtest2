import { useState } from "react";

// Search bar component. The parent (App) passes two props:
// onSearch  -> called when the Search button / form is submitted
// onType    -> called on every key change (used by the RxJS stream)
function SearchBar({ onSearch, onType }) {
  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value);
    onType(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() !== "") {
      onSearch(text.trim());
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter city name..."
        value={text}
        onChange={handleChange}
      />
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;
