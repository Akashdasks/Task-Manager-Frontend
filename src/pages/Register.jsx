import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const [user, setUser] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const onChange = (e, key) => {
    setUser({ ...user, [key]: e.target.value });
  };

  const onBtnClick = async () => {
    if (!user.name || !user.email || !user.password) {
      alert('please fill the fields');
      return;
    }
    try {
      await axios.post('http://localhost:5000/api/auth/register', user);
      alert('Registerd Successfully');
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Register failed');
    }
  };

  return (
    <>
      <div className="container">
        <div className="login-box">
          <h2>Register</h2>
          <div className="register-field">
            <div>
              <label>Name</label>
              <input
                type="text"
                placeholder="Name"
                value={user.name}
                onChange={e => {
                  onChange(e, 'name');
                }}
              />
            </div>
            <div>
              <label>Email</label>
              <input
                type="email"
                placeholder="emial"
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
        </div>
      </div>
    </>
  );
};

export default Register;
