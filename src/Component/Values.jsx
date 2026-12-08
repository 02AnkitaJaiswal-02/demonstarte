
import { useState } from "react";

function Values() {
//   const [status, setStatus] = useState("Not Started");
  const [users, setUsers] = useState([]);

  function handleFetch() {
    // setStatus("Pending...");
    // setUsers([]);
    let result = fetch(
      "https://jsonplaceholder.typicode.com/user"
    );
    console.log("Promise:", result);

  }
  function handleReject() {
    // setStatus("Pending...");
    // setUsers([]);
    let result = fetch("invalid://wrong-url");
    console.log("Promise:", result);

   
  }

  return (
    <>
      <h1>Promise States Demonstration</h1>

      <button onClick={handleFetch}>
        Successful Request
      </button>
      <br/>

      <button onClick={handleReject}>
        Failed Request
      </button>

      {/* <h2>Promise Status: {status}</h2> */}
{/* 
      {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      ))} */}
    </>
  );
}

export default Values;
