import React, { use, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../context/AuthProvider';
import { FaRegEye } from 'react-icons/fa';
import { IoIosEyeOff } from 'react-icons/io';
import { toast } from 'react-toastify';
import { GoogleAuthProvider } from 'firebase/auth';

const googleProvider = new GoogleAuthProvider()

const Login = () => {
    const { loading, setLoading, logInUser, LogInWithGoogle, setUser, setResetEmail } = use(AuthContext)
    const [showPass, setShowPass] = useState(false)


    const emailRef = useRef()

    const location = useLocation()// location of expected route
    // console.log(location)

    const navigate = useNavigate()// navigation function


    // handel signIn 
    const handleLogIn = (e) => {
         
        e.preventDefault()
        const email = e.target.email.value
        const password = e.target.password.value

        // console.log({ email, password })
        setLoading(true)
        logInUser(email, password)
            .then(result => {

                const user = result.user
                // console.log(user)
                setUser(user)

                navigate(location.state || "/")

                toast.success("log in successful")

            })
            .catch(e => {
                toast.error(e.message)
            })
            .finally(() => setLoading(false));
    }

    // handle showing password

    const handleShowHide = () => {
        setShowPass(!showPass)
    }

    // handle google sign in 
    const handleGoogleLogIn = () => {
        setLoading(true)
        LogInWithGoogle(googleProvider)
            .then(result => {
                const user = result.user
                toast.success("log in successful")
                setUser(user)
                navigate(location.state || "/")
            })
            .catch(e => {
                toast.error(e.message)
            })
            .finally(() => setLoading(false));
    }

    const handleReset = () => {
        
        const email = emailRef.current.value
        // console.log(email)
        setResetEmail(email)
    }

    return (
        <div className="md:min-h-screen p-4 flex items-center justify-center  ">
            <title>
                Toy-Topia-Login
            </title>
            {
                loading ? <span className='loading loading-bars'></span>

                    : <div className="card w-full max-w-md bg-white shadow-xl p-8 rounded-2xl">
                        {/* Title */}
                        <h2 className="text-3xl font-bold text-center text-pink-500 mb-6">
                            Welcome Back
                        </h2>

                        {/* Form */}
                        <form onSubmit={handleLogIn} className="space-y-4">
                            {/* Name */}
                            <input
                                type="text"
                                name="email"
                                ref={emailRef}
                                placeholder="Your Email"
                                className="input input-bordered w-full"
                                required
                            />

                            {/* Email */}
                            <div className='relative'>
                                <input
                                    type={showPass ? "text" : "password"}
                                    name="password"
                                    placeholder="Enter password"
                                    className="input input-bordered w-full"
                                    required
                                />
                                <span onClick={handleShowHide} className='absolute top-2.5 right-4'>{showPass ? <IoIosEyeOff /> : <FaRegEye />}</span>
                            </div>
                            {/* reset password  */}
                            <button type='button'  onClick={() => {
                                handleReset(); navigate(`/auth/reset-password`)
                            }}
                                className='text-gray-500 cursor-pointer hover:text-gray-600'>Reset Password?</button>
                            {/* Login Button */}
                            <button className="btn w-full bg-pink-500 hover:bg-pink-600 text-white border-none mt-3">
                                Login
                            </button>
                        </form>
                        {/* google log in */}
                        <button onClick={handleGoogleLogIn} className="btn bg-white my-3 text-pink-500 border-[#e5e5e5] hover:bg-pink-500 hover:text-white">
                            <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                            Login with Google
                        </button>

                        <h4>Do not have an account? Please <Link to='/auth/register' className='text-pink-500 font-bold hover:text-pink-700'>Register</Link></h4>
                    </div>
            }

        </div >
    );
};

export default Login;