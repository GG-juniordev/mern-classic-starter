import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { currentUser } = useAuth();
  const [serverMessage, setServerMessage] = useState('');

  useEffect(() => {
    // Fetch a message from the server to prove backend connection
    fetch(import.meta.env.VITE_API_URL + '/hello')
      .then(res => res.json())
      .then(data => setServerMessage(data.message))
      .catch(err => setServerMessage('Error connecting to server. Is it running?'));
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      <h1>Welcome to MERN Classic Starter</h1>
      <p style={{ marginTop: '1rem' }}>
        {currentUser 
          ? `You are logged in as ${currentUser.email}`
          : "You are not logged in. Please log in to see more."}
      </p>
      
      <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '0.375rem' }}>
        <h3>Server status:</h3>
        <p style={{ color: 'var(--primary-color)', marginTop: '0.5rem' }}>{serverMessage || 'Loading...'}</p>
      </div>
    </div>
  );
}
