import React from 'react'
import { useForm } from 'react-hook-form';
const App = () => {

  const {register, handleSubmit, reset, formState:{errors}} = useForm()
  console.log(errors)
  const handleFormSubmit = (data)=> {
    console.log(data)
    reset()
  }
  return (
    <div>
       <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <form onSubmit={handleSubmit(handleFormSubmit)} className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">

        <h1 className="text-2xl font-bold text-center mb-6">
          Registration Form
        </h1>

        {/* Name */}
        <div className="mb-4">
          <label className="block mb-2 font-medium text-gray-700">
            Name
          </label>

          <input 
          {...register("name", {required:"Name is Required", minLength:{
            value:3, message:"Name must be contain 3 Character"
          },
          maxLength:{
            value:15, message:"Name character should be 15"
          }
        })}
            type="text"
            placeholder="Enter your name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg
                       outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.name && <p className='text-red-800 font-bold '>{errors.name.message}</p>}
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block mb-2 font-medium text-gray-700">
            Email
          </label>

          <input 
          {...register("email, {required:true}")}
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg
                       outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block mb-2 font-medium text-gray-700">
            Password
          </label>

          <input 
          {...register("passw, {required:true}ord")}
            type="password"
            placeholder="Enter your password"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg
                       outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Confirm Password */}
        <div className="mb-6">
          <label className="block mb-2 font-medium text-gray-700">
            Confirm Password
          </label>

          <input 
          {...register("cnfrm, {required:true}pswrd")}
            type="password"
            placeholder="Confirm your password"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg
                       outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg
                     font-semibold hover:bg-blue-700
                     active:scale-95 transition"
        >
          Submit
        </button>

      </form>

    </div>

    </div>
  )
}

export default App