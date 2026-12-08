
import { useEffect, useState } from "react";

function Patch() {
  const [users, setUsers] = useState([]);

  // Step 1: Fetch existing users
  useEffect(() => {
    async function fetchUsers() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      const data = await response.json();

      setUsers(data);
      console.log("Existing Users:", data);
    }

    fetchUsers();
  }, []);

  // Step 2: Update user using PATCH
  async function handleUpdate() {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users/1",
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: "Rahul Sharma"
        })
      }
    );

    // Step 3: Convert response into JavaScript object
    const data = await response.json();

    console.log("Updated User:", data);
  }

  return (
    <>
      <h1>User Details</h1>

      <button onClick={handleUpdate}>
        Update User
      </button>
      
      
    </>
  );
}

export default Patch;
