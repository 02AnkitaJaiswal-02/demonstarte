import { useEffect, useState } from "react";

function Post() {
  const [users, setUsers] = useState([]);
  const [newuser, setNewuser] = useState([]);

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

  // Step 2: Add new user using async/await
  async function handleAdd() {
    //  const newUsers =
    // {
    //   name: "Ankita Jaiswal",
    //   email: "jaiswal@gmail.com"
    // }
    // ;
    // try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(
        //  newUsers
        {
          name: "Ankita Jaiswal",
          email: "jaiswal@gmail.com",
        },
      ),
    });

    // Step 3: Convert response into JavaScript object
    const data = await response.json();

    console.log("New User:", data);

    setNewuser(data);

    // Step 4: Combine old users and new user
    // const updatedList = [...users, data];

    // setUsers(updatedList);

    // console.log("Updated User List:", updatedList);

    // } catch (error) {
    //   console.log("Error:", error);
    // }
  }

  return (
    <>
      <h1>User Details</h1>

      <button onClick={handleAdd}>Add New User</button>

      {/* {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      ))} */}
      <p>{newuser.name}</p>
      <p>{newuser.email}</p>
    </>
  );
}

export default Post;
