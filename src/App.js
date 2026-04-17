import React, { useState, useEffect } from 'react';
import './index.css';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

const API_URL = 'http://127.0.0.1:8000/api';

function App() {

  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    if (currentUser) {
      fetchData();
    }
  }, [currentUser]);

  const getHeaders = () => {
    return {
      'Content-Type': 'application/json'
    };
  };

  const fetchData = async () => {
    try {

      const eventsRes = await fetch(`${API_URL}/events`, {
        headers: getHeaders()
      });

      if (eventsRes.ok) {
        const eventsData = await eventsRes.json();
        setEvents(eventsData);
      }

      if (currentUser.role === 'superadmin' || currentUser.role === 'admin') {

        const usersRes = await fetch(`${API_URL}/users`, {
          headers: getHeaders()
        });

        if (usersRes.ok) {
          const usersData = await usersRes.json();
          setUsers(usersData);
        }

      }

    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  const handleLogin = async (email, password) => {

    try {

      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok && data.status) {

        setCurrentUser(data.data);

        return true;
      }

      return false;

    } catch (error) {

      console.error("Login error:", error);
      return false;

    }

  };

  const handleLogout = () => {
    setCurrentUser(null);
    setEvents([]);
    setUsers([]);
  };

  const addEvent = async (event) => {

    const response = await fetch(`${API_URL}/events`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(event)
    });

    if (response.ok) fetchData();

  };

  const editEvent = async (updatedEvent) => {

    const response = await fetch(`${API_URL}/events/${updatedEvent.id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(updatedEvent)
    });

    if (response.ok) fetchData();

  };

  const deleteEvent = async (id) => {

    const response = await fetch(`${API_URL}/events/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });

    if (response.ok) fetchData();

  };

  const addUser = async (userData) => {

    const response = await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(userData)
    });

    if (response.ok) fetchData();

  };

  const deleteUser = async (id) => {

    const response = await fetch(`${API_URL}/users/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });

    if (response.ok) fetchData();

  };

  return (

    <div className="App">

      {!currentUser ? (

        <Login onLogin={handleLogin} />

      ) : (

        <Dashboard
          user={currentUser}
          events={events}
          users={users}
          onLogout={handleLogout}
          addEvent={addEvent}
          editEvent={editEvent}
          deleteEvent={deleteEvent}
          addUser={addUser}
          deleteUser={deleteUser}
        />

      )}

    </div>

  );

}

export default App;