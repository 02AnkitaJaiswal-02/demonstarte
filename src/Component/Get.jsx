
import { useState, useEffect } from 'react'


function Get() {
  const [users, setUsers] = useState([])


//   useEffect(() => {
//   let result = fetch(
//     "https://jsonplaceholder.typicode.com/users"
//   );

//   console.log("Promise:", result);

//   result.then((response) => {
//     console.log("Response:", response);

//     return response.json();
//   })
//   .then((data) => {
//     console.log("Parsed Data:", data);

//     setUsers(data);
//   });

// }, []);


//  without async/await
  // useEffect(() => {
  //   let result = fetch("https://jsonplaceholder.typicode.com/users");

  //   console.log(result);  
  //   // fetch("https://jsonplaceholder.typicode.com/users")
  //    result.then((response) => response.json())
  //    .then((data) => {
  //       // console.log(data)
  //       setUsers(data)
  //     })

      
  // }, [])


  // with async/ await
    useEffect(() => {

    async function getUsers() {
      let result =   fetch("https://jsonplaceholder.typicode.com/users");

      console.log(result);

      const response = await result;
      console.log(response);
      const data = await response.json();

      console.log(data);
      setUsers(data);
      
    //    try {
    //   const response = await fetch(
    //     "https://jsonplaceholder.typicode.com/users"
    //   );

    //   if (!response.ok) {
    //     throw new Error("Something went wrong!");
    //   }
    //   const data = await response.json();
    //   console.log("Users:", data);
    //   setUsers(data);
    // }
    // catch (error) {
    //   console.log("Error:", error.message);
    // }
    }

    getUsers();

  }, [])

  // error handling
  //  const [loading, setLoading] = useState(true)
  // const [error, setError] = useState("")
  //   useEffect(() => {

  //   async function getUsers() {
  //     try {
  //       setLoading(true)

  //       const response = await fetch("https://jsonplaceholder.typicode.com/user")

  //       if (!response.ok) {
  //         throw new Error("Something went wrong!")
  //       }

  //       const data = await response.json()

  //       console.log(data)
  //       setUsers(data)

  //     } catch (err) {
  //       console.log(err)
  //       setError(err.message)

  //     } 
  //     finally {
  //       setLoading(false)
  //     }
  //   }

  //   getUsers()

  // }, [])

  // if (loading) {
  //   return <h2>Loading...</h2>
  // }

  // if (error) {
  //   return <h2>Error: {error}</h2>
  // }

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
  )
}

export default Get