// Fetch Vs Axios

import React, { useState } from "react";
import axios from "axios";

function Axios_Fetch() {
  const URL = "https://jsonplaceholder.typicode.com/user";

  const [fetchUsers, setFetchUsers] = useState([]);
  const [axiosUsers, setAxiosUsers] = useState([]);

  // FETCH API
  const handleFetch = async () => {
    try {
      const response = await fetch(URL);

      //   if (!response.ok) {
      //     throw new Error("Request failed");
      //   }

      const data = await response.json();

      setFetchUsers(data);
      console.log(data);
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  };

  // AXIOS
  const handleAxios = async () => {
    try {
      const response = await axios.get(URL);

      const data = response.data;

      setAxiosUsers(data);
    } catch (error) {
      console.log("Axios Error:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Fetch API vs Axios</h1>

      <button onClick={handleFetch}>Get Data using Fetch</button>

      <button onClick={handleAxios} style={{ marginLeft: "10px" }}>
        Get Data using Axios
      </button>

      <hr />

      {/* FETCH OUTPUT */}
      <h2>Fetch API Output</h2>

      {fetchUsers.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <p>{user.address.city}</p>
          <hr />
        </div>
      ))}

      {/* AXIOS OUTPUT */}
      <h2>Axios Output</h2>

      {axiosUsers.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <p>{user.address.city}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Axios_Fetch;
