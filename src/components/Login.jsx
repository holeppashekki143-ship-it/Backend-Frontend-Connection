import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../api/auth';
import LoadingSpinner from './LoadingSpinner';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    if (!email || !password) {
      setError('Please enter both email and password.');
      return false;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!validateForm()) return;

    setLoading(true);
    const data = await loginUser({ email, password });
    setLoading(false);

    if (data.token) {
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('userName', data.user.name);
      setMessage('Login successful! Redirecting...');
      setTimeout(() => {
        navigate('/dashboard');
      }, 800);
    } else {
      setError(data.message || 'Login failed. Try again.');
    }
  };

  return (
    <div className="form-panel">
      <h2>Login</h2>
      <p className="small-text">Enter your student account details to continue.</p>

      {error && <div className="alert alert-error">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="student@example.com"
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
        />

        <button type="submit" className="primary-btn">
          {loading ? <LoadingSpinner /> : 'Login'}
        </button>
      </form>

      <p className="bottom-text">
        New here? <Link to="/signup">Create an account</Link>
      </p>
    </div>
  );
}

export default Login;
