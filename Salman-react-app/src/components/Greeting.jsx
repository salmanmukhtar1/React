function Greeting(props) {
  return (
    <div style={{ backgroundColor: "blue", color: "white", padding: "20px"}}>
      <h1>
        Hello, {props.name} {props.surname}!
      </h1>
    </div>
  );
}

export default Greeting;
  