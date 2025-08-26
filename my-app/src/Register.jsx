import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Register() {
    const [values, setValues] = React.useState({
        name: "",       
        email: "",
        password: ""
    });
    const navigate = useNavigate();
    const handleSubmit = (event) => {
        event.preventDefault();
        axios.post('http://localhost:8081/register', values )
        .then(res => {
            if(res.data.Status === "Success"){
                navigate("/login");
            }else{
              alert("Error");
            }
        })
        .catch(err => console.log(err));
    }
  return (
    <div className="vh-100 d-flex justify-content-center align-items-center bg-dark">
      <div className="bg-white p-4 rounded shadow" style={{ width: '400px' }}>
        <h2 className='text-center mb-4'>Sign-Up</h2>
        <form onSubmit = {handleSubmit}>
          {/* Name Input */}
          <div className='mb-3'>
            <label htmlFor="name"><strong>Name</strong></label>
            <input 
              type="text" 
              placeholder='Enter Name' 
              name='name'
              onChange={(e) => setValues({...values, name: e.target.value})}
              className='form-control' 
            /> 
        
          </div>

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
            Sign up
          </button>
          
          {/* Terms and Policies Text */}
          <p className='text-center small mt-3 text-muted'>
            You agree to our terms and policies
          </p>
          
          {/* Link to Login Page */}
          <Link to="/login" className='btn btn-light border w-100 text-decoration-none'>
            Login
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Register;
