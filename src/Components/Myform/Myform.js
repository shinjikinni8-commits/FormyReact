import './Myform.css';
import { useState } from 'react';

export function Myform() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [tel, setTel] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    
    if (login.trim() === '' || password.trim() === '' || email.trim() === '' || tel.trim() === '') {
      alert('Пожалуйста, заполните все поля!');
      return;
    }

    alert('Форма успешно отправлена!');
  }

  function getBorder(value) {
    if(!submitted) return '1px solid black';
    if(value.trim() === '') return '1px solid red';
    return '1px solid green';
  }

  return (
    <div className='Myform'>
      <form onSubmit={handleSubmit}>
        <div>
          <span>Login</span>
          <input
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            style={{backgroundColor: 'blue'}}
          />
        </div>

        <div>
          <span>Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{backgroundColor: 'red'}}
          />
        </div>
        <button type="submit">Ok</button>
        <div>
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <span>Tell</span>
          <input
            type="tel"
            value={tel}
            onChange={(e) => setTel(e.target.value)}
          />
        </div>
      </form>
    </div>
  );
}

export default Myform;
