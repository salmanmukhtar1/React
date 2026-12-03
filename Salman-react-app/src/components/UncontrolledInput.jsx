import { useRef, useState } from "react";

function UncontrolledInput() {
  const inputRef = useRef();
  const [surname, setSurname] = useState("");

  const handleSubmit = () => {
    setSurname(inputRef.current.value);
  };

  return (
    <div>
      <p>{surname}</p>
      <input type="text" ref={inputRef} />
      <button onClick={handleSubmit}>Show Surname</button>
    </div>
  );
}

export default UncontrolledInput;
