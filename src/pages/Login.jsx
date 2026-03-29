import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [user, setUser] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const onChange = (e, key) => {
    setUser({ ...user, [key]: e.target.value });
  };

  const onBtnClick = async () => {
    if (!user.email || !user.password) {
      alert('please fill the fields');
      return;
    }
    try {
      const response = await axios.post(
        'http://localhost:5000/api/auth/login',
        user
      );
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        navigate('/tasks');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <>
      <div className="container">
        <div className="login-box">
          <h2>Login</h2>
          <div className="login-field">
            <div>
              <label>Email</label>
              <input
                type="email"
                placeholder="Email"
                value={user.email}
                onChange={e => {
                  onChange(e, 'email');
                }}
              />
            </div>
            <div>
              <label>Password</label>
              <input
                type="password"
                placeholder="Password"
                value={user.password}
                onChange={e => {
                  onChange(e, 'password');
                }}
              />
            </div>
          </div>
          <button className="primary-btn" onClick={onBtnClick}>
            Sign In
          </button>
          <div className="login-links">
            <p>
              Don't have an account? <Link to="/register">Sign up</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
