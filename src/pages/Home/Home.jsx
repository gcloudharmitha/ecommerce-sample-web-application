import { useState } from 'react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

function Home() {
  const [email, setEmail] = useState('');

  return (
    <div style={{ padding: '24px', maxWidth: '400px' }}>
      <h1>Home Page</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '24px' }}>
        <Input
          label="Email"
          id="email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={email === 'bad' ? 'This email is not valid' : ''}
        />

        <p>You typed: {email}</p>

        <Button fullWidth>Login</Button>
      </div>
    </div>
  );
}

export default Home;