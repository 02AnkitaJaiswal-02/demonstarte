import { useEffect, useState } from "react";

function Put() {
  const [users, setUsers] = useState([]);

  // Step 1: Fetch existing users
  useEffect(() => {
    async function fetchUsers() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );

      const data = await response.json();

      setUsers(data);
      console.log("Existing Users:", data);
    }

    fetchUsers();
  }, []);

  // Step 2: Update user using PUT
  async function handleUpdate() {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users/1",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: "Rahul Sharma",
          username: "rahul123",
          email: "rahul@gmail.com",
        }),
      },
    );

    // Step 3: Get updated response
    const data = await response.json();

    console.log("Updated User:", data);

    // Step 4: Update React state
    // setUsers((previousUsers) =>
    //   previousUsers.map((user) =>
    //     user.id === data.id
    //       ? { ...user, ...data }
    //       : user
    //   )
    // );
  }

  return (
    <>
      <h1>User Details</h1>

      <button onClick={handleUpdate}>Update User</button>

      {/* {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.username}</p>
          <p>{user.email}</p>
        </div>
      ))} */}
    </>
  );
}

export default Put;
