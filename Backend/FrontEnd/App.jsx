import { useState, useEffect } from 'react';
import axios from 'axios';

// Connect to our backend
const API_URL = 'http://localhost:5000/api';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [tasks, setTasks] = useState([]);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [newTask, setNewTask] = useState('');

  // Helper to attach token to requests
  const authConfig = { headers: { Authorization: `Bearer ${token}` } };

  // Login Function
  const login = async () => {
    try {
      const res = await axios.post(`${API_URL}/auth/login`, { username, password });
      setToken(res.data.token);
      localStorage.setItem('token', res.data.token);
    } catch (err) {
      alert('Login Failed');
    }
  };

  // Register Function
  const register = async () => {
    try {
      await axios.post(`${API_URL}/auth/register`, { username, password });
      alert('Registered! Now Login.');
    } catch (err) {
      alert('Registration Failed');
    }
  };

  // Get Tasks Function
  const fetchTasks = async () => {
    const res = await axios.get(`${API_URL}/tasks`, authConfig);
    setTasks(res.data);
  };

  // Add Task Function
  const addTask = async () => {
    await axios.post(`${API_URL}/tasks`, { title: newTask }, authConfig);
    setNewTask('');
    fetchTasks();
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  // Load tasks automatically when logged in
  useEffect(() => {
    if (token) fetchTasks();
  }, [token]);

  // SCREEN 1: If not logged in, show Login Form
  if (!token) {
    return (
      <div style={{ padding: '50px' }}>
        <h2>Login or Register</h2>
        <input placeholder="Username" onChange={e => setUsername(e.target.value)} /><br/>
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} /><br/><br/>
        <button onClick={login}>Login</button>
        <button onClick={register} style={{marginLeft:'10px'}}>Register</button>
      </div>
    );
  }

  // SCREEN 2: If logged in, show Dashboard
  return (
    <div style={{ padding: '50px' }}>
      <h2>My Dashboard</h2>
      <button onClick={logout}>Logout</button>
      <hr/>
      <h3>Add A Task</h3>
      <input value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="Task name..." />
      <button onClick={addTask}>Add</button>
      
      <h3>My Tasks</h3>
      <ul>
        {tasks.map(t => <li key={t._id}>{t.title} - <b>{t.status}</b></li>)}
      </ul>
    </div>
  );
}

export default App;