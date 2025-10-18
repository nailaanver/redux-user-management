import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addUser } from './features/users/userSlice';

function App() {
  // Use the useSelector hook to read the `users` state
  const users = useSelector((state) => state.users.users);
  
  // Use the useDispatch hook to get the dispatch function
  const dispatch = useDispatch();

  // Local state for the new user's name
  const [userName, setUserName] = useState('');

  // Function to handle adding a user
  const handleAddUser = () => {
    if (userName.trim()) { // Ensure the name is not empty
      const newUser = {
        id: Date.now(), // Generate a unique ID
        name: userName,
      };
      dispatch(addUser(newUser)); // Dispatch the addUser action
      setUserName(''); // Clear the input field
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>User Management</h1>
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Enter user name"
        />
        <button onClick={handleAddUser} style={{ marginLeft: '10px' }}>
          Add User
        </button>
      </div>
      
      <h2>User List</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {users.map((user) => (
          <li key={user.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
