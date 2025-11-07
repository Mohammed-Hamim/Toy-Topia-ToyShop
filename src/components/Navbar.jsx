import React, { use } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { AuthContext } from '../context/AuthProvider';
import Loading from './Loading';

const Navbar = () => {

    const { user, loading, LogOut } = use(AuthContext)
    const navigate = useNavigate()
    // console.log(user)

    // if (loading) {
    //     <Loading></Loading>
    //     return
    // }



    const handleLogOut = () => {
        LogOut()
            .then(() => {
                // Sign-out successful.
                navigate('/')
            }).catch((error) => {
                // An error happened.
                alert(error.message)
            });
    }



    return (
        <nav className="navbar w-11/12 mx-auto  ">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow">
                        <NavLink className='text-pink-500 hover:text-pink-600 font-semibold' to='/'>Home</NavLink>
                        <NavLink className='text-pink-500 hover:text-pink-600 font-semibold' to='/all-toys'>All Toys</NavLink>
                        <NavLink to='/auth/my-profile' className='text-pink-500 hover:text-pink-600 font-semibold'  >My Profile</NavLink>
                    </ul>
                </div>
                <Link to="/" className='text-2xl font-bold text-pink-600'>Toy-Topia</Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-3">
                    <NavLink className=" font-semibold text-pink-500 hover:text-pink-700" to='/'>Home</NavLink>
                    <NavLink className=" font-semibold text-pink-500  hover:text-pink-700" to='/all-toys'>All Toys</NavLink>
                    <NavLink className=" font-semibold text-pink-500 hover:text-pink-700 " to='/auth/my-profile'>My Profile</NavLink>
                </ul>
            </div>
            <div className="navbar-end gap-3">
                {
                    user ? <div className='w-15 h-15 group border border-pink-500 rounded-full relative'>
                        <img className='w-15 h-15 rounded-full' src={user?.photoURL} alt="" />

                        <div className={`absolute right-0 top-[-60px] group-hover:top-[60px] duration-500  w-48 p-2 bg-white shadow-md rounded-lg  `}>
                            <span className='text-pink-500'>{user?.displayName}</span>
                        </div>
                    </div> : <Link to='/auth/login' className='btn   place-content-center bg-pink-500 text-white '>Log In</Link>
                }
                {
                    user && <button onClick={handleLogOut} className='btn place-content-center bg-pink-500 text-white '>Log out</button>
                }
            </div>
        </nav>
    );
};

export default Navbar;