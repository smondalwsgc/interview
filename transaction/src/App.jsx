import { useState } from "react";
import { CategorySelect } from "./transaction.jsx";

export default function App() {

  const [category, setCategory] = useState("food");

  return (
    <>
      <h2>Transaction Dashboard</h2>

      <label>
        Choose Category:{" "}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="food">Food</option>
          <option value="transport">Transport</option>
          <option value="utilities">Utilities</option>
          <option value="entertainment">Entertainment</option>
          <option value="health">Health</option>
          <option value="other">Other</option>
        </select>
      </label>

      <hr />

      <CategorySelect category={category} />

    </>
  );
}
