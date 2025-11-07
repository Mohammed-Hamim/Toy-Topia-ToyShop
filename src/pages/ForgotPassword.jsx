import React, { use } from 'react';
import { AuthContext } from '../context/AuthProvider';
import { toast } from 'react-toastify';




const ForgotPassword = () => {


   const { ResetPassword, resetEmail } = use(AuthContext)
   // console.log(resetEmail)


   const handelPasswordReset = (e) => {
      e.preventDefault()
      const email = e.target.email.value
      // console.log(email)
      ResetPassword(email)
         .then(() => {
            toast.success('Password reset email sent! Redirecting you to Gmail...')
            setTimeout(() => {
               window.location.href = "https://mail.google.com";
            }, 2500)


         })
         .catch(e => {
            toast.error(e.message)
         })


   }


   return (
      <div className='md:min-h-screen p-4 w-11/12 mx-auto   flex justify-center items-center'>
         <title>Reset-Password</title>

         <div className='bg-white space-y-8 shadow-md p-5 rounded-2xl'>
            <h2 className='text-pink-500 text-3xl font-bold'>Reset Your Password</h2>
            <form onSubmit={handelPasswordReset}>

               <input type="email" defaultValue={resetEmail} placeholder='email' name='email' className='input w-full' required/>

               <button className='btn w-full my-6 bg-pink-500 hover:bg-pink-600 text-white font-bold '>Reset</button>
            </form>
         </div>
      </div>
   );
};

export default ForgotPassword;