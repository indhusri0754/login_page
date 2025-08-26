import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [values, setValues] = React.useState({     
        email: "",
        password: ""
    });
    const navigate = useNavigate();
    axios.defaults.withCredentials = true;
    const handleSubmit = (event) => {
        event.preventDefault();
        axios.post('http://localhost:8081/login', values )
        .then(res => {
            if(res.data.Status === "Success"){
                navigate("/");
            }else{
              alert(res.data.message);
            }
        })
        .catch(err => console.log(err));
    }
  return (
    <div className="vh-100 d-flex justify-content-center align-items-center bg-dark">
      <div className="bg-white p-4 rounded shadow" style={{ width: '400px' }}>
        <h2 className='text-center mb-4'>Login</h2>
        <form onSubmit={handleSubmit}>
          {/* Email Input */}
          <div className='mb-3'>
            <label htmlFor="email"><strong>Email</strong></label>
            <input 
              type="email" 
              placeholder='Enter Email' 
              name='email'
              onChange={(e) => setValues({...values, email: e.target.value})}
              className='form-control' 
            />
          </div>

          {/* Password Input */}
          <div className='mb-3'>
            <label htmlFor="password"><strong>Password</strong></label>
            <input 
              type="password" 
              placeholder='Enter Password' 
              name='password'
               onChange={(e) => setValues({...values, password: e.target.value})}
              className='form-control'
            />
          </div>

          {/* Submit Button */}
          <button type='submit' className='btn btn-success w-100'>
            Login
          </button>

          {/* Link to Register Page */}
          <p className='text-center small mt-3 text-muted'>
            Don’t have an account?
          </p>
          <Link to="/register" className='btn btn-light border w-100 text-decoration-none'>
            Sign Up
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Login;
