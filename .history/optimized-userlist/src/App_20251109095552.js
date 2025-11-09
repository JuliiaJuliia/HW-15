import React, { useState, useCallback, useMemo } from "react";
import UserList from "./UserList";

function App() {
  const userList = [
    { id: 1, name: "Alice Johnson" },
    { id: 2, name: "Bob Smith" },
    { id: 3, name: "Charlie Brown" },
    { id: 4, name: "David Wilson" },
    { id: 5, name: "Eva Green" },
  ];

  const [filter, setFilter] = useState("");

  // Мемоизируем функцию фильтрации
  const filterUsers = useCallback(
    (text) => {
      return userList.filter((user) =>
        user.name.toLowerCase().includes(text.toLowerCase())
      );
    },
    [userList]
  );

  // Мемоизируем отфильтрованный список
  const filteredUsers = useMemo(() => filterUsers(filter), [filter, filterUsers]);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Optimized User List</h1>
      <input
        type="text"
        placeholder="Filter users..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ padding: "5px", width: "250px", marginBottom: "20px" }}
      />
      <UserList users={filteredUsers} />
    </div>
  );
}

export default App;
