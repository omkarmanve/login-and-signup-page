
import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: '#f5f5f5',
    fontFamily: 'Arial, sans-serif'
  };

  const cardStyle = {
    background: '#fff',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0px 4px 15px rgba(0,0,0,0.2)',
    width: '400px',
    textAlign: 'center'
  };

  const buttonStyle = {
    padding: '10px 20px',
    marginTop: '20px',
    borderRadius: '5px',
    border: 'none',
    background: '#f44336',
    color: '#fff',
    fontSize: '16px',
    cursor: 'pointer'
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1>Welcome, {user?.name}</h1>
        <p>Email: {user?.email}</p>
        <button style={buttonStyle} onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Dashboard;
