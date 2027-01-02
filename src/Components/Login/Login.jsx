import React from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

const Login = () => {
  return (
    <div>
      <section className="login-section">
        <div className="login-div">
          <h1>Login</h1>
          <p>
            Are you a new Member? <Link to="/signup">Sign Up Here</Link>
          </p>

          <form>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="Enter your email" required />

            <label htmlFor="pwd">Password</label>
            <input type="password" id="pwd" name="pwd" placeholder="Enter your password" required />

            <div className="form-button">
              <button type="submit" id="login-btn">Login</button>
              <button type="reset" id="reset-btn">Reset</button>
            </div>

            <p id="reset-pwd">
              Forgot your password? <Link to="/reset-password">Reset it here</Link>
            </p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Login;
