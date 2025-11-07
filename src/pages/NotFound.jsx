import React from 'react';
import { Link } from 'react-router';
 

const NotFound = () => {
    return (
        <div className='md:min-h-screen p-4 flex min-h-screen justify-center items-center'>
              <title>
              404-Error
            </title>
            <div className='flex justify-center items-center flex-col'>
                  <span className='text-red-500 text-6xl font-bold mt-3'>404 </span>
                <h2 className='text-3xl font-bold'>OOPS! Page not Found</h2>
              
            <Link className='my-10 btn bg-pink-500 text-white' to='/'>Go Home</Link>

            </div>
        </div>
    );
};

export default NotFound;