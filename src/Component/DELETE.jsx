
import { useEffect, useState } from "react";

function Delete() {
  const [users, setUsers] = useState([]);

  // Step 1: Fetch existing users
  useEffect(() => {
    async function fetchUsers() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      const data = await response.json();

    //   setUsers(data);
      console.log("Existing Users:", data);
    }

    fetchUsers();
  }, []);

  // Step 2: Delete user
  async function handleDelete(id) {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`,
      {
        method: "DELETE"
      }
    );
    console.log(response);
  }
  
    // const data = await response.json();

    // console.log("Deleted User:", data);

    // Step 3: Update React state
    // setUsers((previousUsers) =>
    //   previousUsers.filter((user) => user.id !== id)
    // );
  // }

  return (
    <>
      <h1>User Details</h1>

       {/* {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>

          <button onClick={() => handleDelete(user.id)}>
            Delete
          </button>
        </div>
      ))}  */}
       <button onClick={() => handleDelete(1)}>
            Delete
          </button>
    </>
  );
}

export default Delete;
