import './App.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function App() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirm: ''
  });
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!isLogin && formData.password !== formData.confirm) {
      setMessage("Passwords don't match!");
      return;
    }

    const payload = isLogin 
      ? { username: formData.username, password: formData.password }
      : { username: formData.username, email: formData.email, password: formData.password };

    const url = isLogin 
      ? 'http://127.0.0.1:8000/login/' 
      : 'http://127.0.0.1:8000/register/';

    try {
      const response = await fetch(url, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      
      const data = await response.json();
      setMessage(data.message);
      console.log(data.message);
      navigate('/Main');
    } catch (error) {
      setMessage('Error connecting to server');
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    setMessage(''); // Clear message when switching modes
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>{isLogin ? "Minecraft Contest Login" : "Register Account"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input 
              type="text" 
              id="username" 
              placeholder="Enter your username" 
              value={formData.username}
              onChange={handleInputChange}
              required 
            />
          </div>
          {!isLogin && (
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input 
                type="email" 
                id="email" 
                placeholder="Enter your email" 
                value={formData.email}
                onChange={handleInputChange}
                required={!isLogin}
              />
            </div>
          )}
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              placeholder="Enter your password" 
              value={formData.password}
              onChange={handleInputChange}
              required 
            />
          </div>
          {!isLogin && (
            <div className="input-group">
              <label htmlFor="confirm">Confirm Password</label>
              <input 
                type="password" 
                id="confirm" 
                placeholder="Confirm your password" 
                value={formData.confirm}
                onChange={handleInputChange}
                required={!isLogin}
              />
            </div>
          )}
          <button type="submit" className="login-btn">
            {isLogin ? "Login" : "Register"}
          </button>
        </form>
        
        {message && <div className="message">{message}</div>}
        
        <span
          className="switch-link"
          onClick={switchMode}
        >
          {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
        </span>
      </div>
    </div>
  );
}

export default App;