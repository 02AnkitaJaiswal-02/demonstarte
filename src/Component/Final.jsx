
import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Unable to fetch users!");
        }

        const data = await response.json();

        setUsers(data);
      }
      catch (error) {
        setError(error.message);
      }
    //   finally {
        setLoading(false);
    //   }
    }

    fetchUsers();
  }, []);

  // Loading State
  if (loading) {
    return <h2>Loading users...</h2>;
  }

  // Error State
  if (error) {
    return <h2>Error: {error}</h2>;
  }

  // Empty State
  if (users.length === 0) {
    return <h2>No users found!</h2>;
  }

  // Success State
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

export default App;
