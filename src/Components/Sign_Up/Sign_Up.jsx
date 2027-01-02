import React from 'react';
import { Link } from 'react-router-dom';
import './Sign_Up.css';

const Sign_Up = () => {
  return (
    <div>
      <section className="sign-up-section">
        <h1>Sign Up</h1>
        <p>
          Already a Member? <Link to="/login">Login</Link>
        </p>

        <form>
          <label htmlFor="role">Role</label><br />
          <select id="role" name="role" required>
            <option value="">Select your role</option>
            <option value="patient">Patient</option>
            <option value="healthcare-professional">Healthcare Professional</option>
          </select><br />

          <label htmlFor="name">Name</label><br />
          <input type="text" id="name" name="name" placeholder="Enter your name" required /><br />

          <label htmlFor="phone">Phone</label><br />
          <input type="tel" id="phone" name="phone" placeholder="Enter your phone number" required /><br />

          <label htmlFor="email">Email</label><br />
          <input type="email" id="email" name="email" placeholder="Enter your email" required /><br />

          <label htmlFor="pwd">Password</label><br />
          <input type="password" id="pwd" name="pwd" placeholder="Enter your password" required />

          <div className="form-button">
            <button type="submit" id="sign-up-btn">Sign Up</button>
            <button type="reset" id="reset-btn">Reset</button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default Sign_Up;
