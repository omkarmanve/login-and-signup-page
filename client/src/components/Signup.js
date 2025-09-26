
import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await axios.post('http://localhost:5000/api/auth/signup', {
        name,
        email,
        password
      });

      if (res.data.user) {
        login(res.data.user);
        navigate('/dashboard');
      } else {
        setError('Signup failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  
  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: '#f5f5f5',
    fontFamily: 'Arial, sans-serif'
  };

  const formStyle = {
    background: '#fff',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0px 4px 15px rgba(0,0,0,0.2)',
    width: '350px',
    textAlign: 'center'
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    margin: '10px 0',
    borderRadius: '5px',
    border: '1px solid #ccc',
    fontSize: '16px'
  };

  const buttonStyle = {
    width: '100%',
    padding: '10px',
    margin: '15px 0',
    borderRadius: '5px',
    border: 'none',
    background: '#4caf50',
    color: '#fff',
    fontSize: '16px',
    cursor: 'pointer'
  };

  const linkStyle = {
    color: '#4caf50',
    textDecoration: 'none',
    fontWeight: 'bold'
  };

  return (
    <div style={containerStyle}>
      <form style={formStyle} onSubmit={handleSubmit}>
        <h2 style={{ marginBottom: '20px' }}>Signup</h2>
        {error && <p style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}
        <input
          style={inputStyle}
          type="text"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <input
          style={inputStyle}
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          style={inputStyle}
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button style={buttonStyle} type="submit">Signup</button>
        <p>
          Already have an account? <Link style={linkStyle} to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
