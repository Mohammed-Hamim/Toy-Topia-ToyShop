import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../context/AuthProvider';
import { IoIosEyeOff } from 'react-icons/io';
import { FaRegEye } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { GoogleAuthProvider } from 'firebase/auth';

const googleProvider = new GoogleAuthProvider()

const Register = () => {
    const { loading, setLoading, setUser, createUser, LogInWithGoogle, updateUserProfile } = use(AuthContext)
    const [showPass, setShowPass] = useState(false)
    const navigate = useNavigate()


    //handle register 
    const handleRegister = (e) => {
        e.preventDefault()
        const name = e.target.name.value;
        const photo = e.target.photo.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        const uppercasePattern = /[A-Z]/; 

        const lowercasePattern = /[a-z]/;

        const lengthPattern = /.{6,}/;

        if (!uppercasePattern.test(password)) {
            toast.error("Password must have a uppercase letter ")
            return;
        } else if (!lowercasePattern.test(password)) {
            toast.error("Password must have a lowercase letter")
            return
        } else if (!lengthPattern.test(password)) {
            toast.error("Password length must be longer than 6 character")
            return
        }
        // console.log({name, photo, email, password})
        setLoading(true)
        createUser(email, password)
            .then(result => {
                const user = result.user

                //update user
                updateUserProfile({
                    displayName: name, photoURL
                        : photo
                })
                    .then(() => {
                        setUser({
                            ...user, displayName: name, photoURL
                                : photo
                        }) // add name and photo to user object
                        toast.success('user created successfully')
                        navigate('/')
                    }).catch(e => {
                        toast.error(e.message)
                    })

            })
            .catch(e => {
                toast.error(e.message)
            })
            .finally(() => setLoading(false))
    }


    // handle password show and hide
    const handleShowHide = () => {
        setShowPass(!showPass)
    }


    // sign in with google
    const handleGoogleSignIn = () => {
        LogInWithGoogle(googleProvider)
            .then(result => {
                const user = result.user
                setUser(user)

                toast.success("User Created Successfully")
                navigate('/')
            })
            .catch(e => {

                toast.error(e.message)
            })
    }

    return (
        <div className="md:min-h-screen flex items-center justify-center p-4 ">
            <title>
              Toy-Topia-Register
            </title>

            {
                loading ? <span className='loading loading-bars'></span> :
                    <div className="card w-full max-w-md bg-white shadow-xl p-8 rounded-2xl">
                        {/* Title */}
                        <h2 className="text-3xl font-bold text-center text-pink-500 mb-6">
                            Create New Account
                        </h2>

                        {/* Form */}
                        <form onSubmit={handleRegister} className="space-y-4">
                            {/* Name */}
                            <input
                                name='name'
                                type="text"
                                placeholder="Your Name"
                                className="input input-bordered w-full"
                                required
                            />
                            {/* photo */}
                            <input
                                name="photo"
                                type="text"
                                placeholder="Photo Url"
                                className="input input-bordered w-full"
                                required
                            />
                            {/* email */}
                            <input
                                name="email"
                                type="email"
                                placeholder="abc@bcd.com"
                                className="input input-bordered w-full"
                                required
                            />

                            {/* password */}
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

                            {/* Login Button */}
                            <button className="btn w-full bg-pink-500 hover:bg-pink-600 text-white border-none mt-3">
                                Register
                            </button>
                        </form>
                        {/* google log in */}
                        <button onClick={handleGoogleSignIn} className="btn bg-white my-3 text-pink-500 border-[#e5e5e5] hover:bg-pink-500 hover:text-white">
                            <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                            Login with Google
                        </button>
                        <h4>Already have an account? Please <Link to='/auth/login' className='text-pink-500 font-bold hover:text-pink-700'>Login</Link></h4>
                    </div>
            }

        </div>
    );
};

export default Register;