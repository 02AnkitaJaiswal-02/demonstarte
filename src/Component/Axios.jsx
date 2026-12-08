
import { useEffect, useState } from "react";
import axios from "axios";

function Axios() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function fetchUsers() {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );

      console.log(response);
      setUsers(response.data);
    }

    fetchUsers();
  }, []);

  return (
    <>
      <h1>User Details</h1>

      {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </>
  );
}

export default Axios;
