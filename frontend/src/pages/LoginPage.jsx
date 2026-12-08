import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      if (isRegister) {
        await api.post('/auth/register', { name, email, password, phone });
        setMessage('Registered! Please login now.');
        setIsRegister(false);
        return;
      }
      const res = await api.post('/auth/login', { email, password });
      const { token, customer } = res.data.data;
      login(customer, token);
      navigate(customer.role === 'customer' ? '/my-parcels' : '/agent');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  }

  return (
    <div className="container">
      <h2>{isRegister ? 'Register' : 'Login'}</h2>
      <form onSubmit={handleSubmit}>
        {isRegister && (
          <>
            <input placeholder="Name" aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <input placeholder="Phone" aria-label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          </>
        )}
        <input type="email" placeholder="Email" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" aria-label="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
      </form>

      {error && <p className="form-message error">{error}</p>}
      {message && <p className="form-message success">{message}</p>}

      <button className="auth-toggle" onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? 'Have an account? Login' : 'New user? Register'}
      </button>
    </div>
  );
}