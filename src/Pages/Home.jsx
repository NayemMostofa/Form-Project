import React, { useState } from 'react'

const Home = () => {
    const [email,setEmail] = useState ("")
    const [emailError,setEmailError] = useState ("")
    const [password,setPassword] = useState ("") 
    const [passError,setPassError] = useState ("")
     
    let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let passwordRegex =  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,20}$/;

    const handleClick = (e) => {
      e.preventDefault()

      
      if (email === ""){
        setEmailError("Enter your email pls")
      } else if (!emailRegex.test(email)) {
        setEmailError("Please enter a valid email")
      } else {
        setEmailError("")   
      }

     
     if (password === "") {
       setPassError("Enter your password pls")
    } else if (password.length < 8) {
       setPassError("Password must be at least 8 characters")
    } else if (!passwordRegex.test(password)) {
      setPassError("contains uppercase,lowercase,special charecter,number")
    } else {
      setPassError("")  
    }

    }

  return (
    <div>
      <form className="max-w-sm mx-auto my-50">
        <div className="mb-5">
          <label htmlFor="email" className="block mb-2.5 text-sm font-medium text-heading">Your email</label>
          <input 
            onChange={ (e) => setEmail (e.target.value)} 
            type="email" 
            id="email" 
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" 
            placeholder="Enter Your Email"  
          />
          <p className='text-red-500'>{emailError}</p>
        </div>
        <div className="mb-5">
          <label htmlFor="password" className="block mb-2.5 text-sm font-medium text-heading">Your password</label>
          <input 
            onChange={ (e) => setPassword(e.target.value)} 
            type="password" 
            id="password" 
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" 
            placeholder="Enter Your Password"  
          />
          <p className='text-red-500'>{passError}</p>
        </div>
        
        <button 
          onClick={handleClick} 
          type="submit" 
          className="text-white bg-black box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        >
          Submit
        </button>
      </form>
    </div>
  )
}

export default Home
