// import React from 'react'
// import Patch from './Component/Patch'
import Post from "./Component/Post";
import Put from "./Component/Put";
// import DELETE from './Component/DELETE'
import Values from "./Component/Values";
// import Get from './Component/Get'
// import Final from './Component/Final'
// import Axios_Fetch from "./Component/Axios_Fetch";

// const App = () => {
//   //   async function handleAdd() {
//   //     const response = await fetch(
//   //       "https://jsonplaceholder.typicode.com/users",
//   //       {
//   //         method: "POST",
//   //         headers: {
//   //           "Content-Type": "application/json"
//   //         },
//   //         body: JSON.stringify({
//   //           name: "Rahul Sharma",
//   //           email: "rahul@gmail.com"
//   //         })
//   //       }
//   //     );
//   //     // Step 3: Convert response into JavaScript object
//   //     const data = await response.json();
//   //     console.log("New User:", data);

//   //     // Step 4: Combine old users and new user
//   //     // const updatedList = [...users, data];
//   //     // setUsers(updatedList);
//   //     // console.log("Updated User List:", updatedList);
//   // }

//   return (
//     <div>
//       {/* <h1>User Details</h1> */}

//       {/* <button onClick={handleAdd}>
//         Add New User
//       </button> */}
//       {/* <Patch/> */}
//       {/* <Post/> */}
//       {/* <Put/> */}
//       {/* <DELETE/> */}
//       {/* <Values/> */}
//       {/* <Get/> */}
//       <Final/>

//     </div>
//   )
// }

// export default App

import React, { useState, useEffect } from "react";
// import Values from './Component/Values';
import Get from "./Component/Get";
import MZ_Get from "./Component/MZ_Get";
import Axios_Fetch from "./Component/Axios_Fetch";

const App = () => {
  const [users, setUsers] = useState([]);
  //  useEffect(() => {
  //     async function fetchUsers() {
  //      try {
  //     const response = await fetch(
  //       "https://jsonplaceholder.typicode.com/user"
  //     );
  //     if (!response.ok) {
  //       throw new Error("Something went wrong!");
  //     }
  //     const data = await response.json();
  //     console.log("Users:", data);
  //     setUsers(data);
  //   }
  //   catch (error) {
  //     console.log("Error:", error.message);
  //   }
  //     }
  //     fetchUsers();
  //   }, []);

  return (
    <div>
      {/* <Get/> */}
      {/* < MZ_Get/> */}
      {/* <Post/> */}
      {/* <Put /> */}
      {/* <Values /> */}
      <Axios_Fetch />
    </div>
  );
};

export default App;
