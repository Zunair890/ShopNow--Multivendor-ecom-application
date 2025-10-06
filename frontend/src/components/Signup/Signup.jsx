import React, { useState } from 'react'
import  {AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai"
import styles from '../../styles/style';
import { Link } from 'react-router-dom';
import {RxAvatar} from "react-icons/rx"
import { server } from '../../server';
import axios from "axios";
function Login() {
  const [email, setEmail]= useState("");
  const [fullName, setFullName]= useState("")
  const [password,setPassword]= useState("");
  const [showPassword,setShowPassword]= useState(false);
  const [avatar,setAvatar]= useState(null);

  const handleSubmit=async(e)=>{
    e.preventDefault();
    const config= {headers: {"Content-Type": "multipart/form-data"}};
    const newForm= new FormData();

    newForm.append("file",avatar);
    newForm.append("name",fullName);
    newForm.append("email",email);
    newForm.append("password",password);

    axios.post(`${server}/api/v2/user/create-user`,newForm,config).then((res)=>{
      alert(res.data.message);
      console.log(res.data)
    }).catch((err)=>{
      console.log("Error:", err);
      if (err.response) {
        alert(err.response.data.message || "Something went wrong!");
      } else {
        alert("Network error - make sure backend is running!");
      }
    })
  };


  const handleFileInputChange=(e)=>{
    const file= e.target.files[0];
    setAvatar(file);
  }
  return (
     <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg-px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Sign up for an account
        </h2>
      </div>
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
               Full Name
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  name="fullName"
                  autoComplete="name"
                  required
                  placeholder="Full Name"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
               Email Address
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="Email Address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <div className="mt-1 relative">
                <input
                   type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  required
                  placeholder="Your Password"
                  value={password}
                  onChange={e=> setPassword(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />

             {
              showPassword ? (
                <AiOutlineEye
                className="absolute right-2 top-2 cursor-pointer"
                size={24}
                onClick={()=> setShowPassword(!showPassword)}
                />
              ):(
                <AiOutlineEyeInvisible
                className='absolute right-2 top-2 cursor-pointer'
                size={24}
                onClick={()=> setShowPassword(!showPassword)}
                />
              )
             }


      </div>
      </div>
      
     

      <div>
        <label htmlFor="avatar"
        className='block text-sm font-medium text-gray-700'
        ></label>
        <div className='mt-2 flex items-center'>
            <span className='inline-block h-8 w-8 rounded-full overflow-hidden'>

                {
                    avatar ? (
                        <img src={URL.createObjectURL(avatar)} alt="User profile" className='h-full w-full object-cover rounded-full' />
                    ):(
                        <RxAvatar className="h-8 w-8"/>
                    )
                }
            </span>
            <label htmlFor="file" className='ml-5 flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer'>
                <span>Uplaod a File</span>
                <input type="file"
                id="file"
                name="file"
                accept='.jpg,.jpeg,.png'
                className='sr-only'
                onChange={handleFileInputChange}
                />
            </label>
        </div>
      </div>

      
      <div >

        <button type='submit' className='group relative w-full h-[40px] flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-500'>Submit</button>    
       <div className={`${styles.normalFlex} w-full pt-2`}>
        <h4>Already have an account?</h4>
        <Link to="/login" className="text-blue-600 pl-3">Sign In</Link>
       </div>

      </div>
      </form>
      </div>
      </div>
      
      </div>

  )
}

export default Login