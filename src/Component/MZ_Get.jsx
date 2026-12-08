import React from 'react'
import { useEffect } from 'react';

const MZ_Get = () => {
    
     useEffect(() => {
        async function getUsers() {

        //   let result =   fetch("https://jsonplaceholder.typicode.com/user");
        let result= fetch("invalid://wrong-url");
          console.log(result);

        //   const response = await result;
        //   console.log(response);

        //   const data = await response.json();
        //   console.log(data);
        //   setUsers(data);

        }
          getUsers(); 
        }, [])  
       
  return (
    <div>
      <h1>User Details</h1>
    </div>
  )
}

export default MZ_Get
