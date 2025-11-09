import React from "react";

const UserList = ({ users }) => {
  console.log("UserList rendered"); // для проверки рендеров
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
};

export default React.memo(UserList);
