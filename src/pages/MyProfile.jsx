import React, { use } from 'react';
import { AuthContext } from '../context/AuthProvider';
import { toast } from 'react-toastify';

const MyProfile = () => {

    const { user, updateUserProfile } = use(AuthContext)
    const { email, photoURL, displayName } = user

    // console.log(user)


    // handle update user 
    const handleUpdateUser = (e) => {
        e.preventDefault()
        let name = e.target.name.value;
        if (name === "") {
            name = displayName
        }// checking name

        let photoUrl = e.target.photo.value;
        if (photoUrl === "") {
            photoUrl = photoURL;
        }// checking photo url 

        // console.log({ name, photoUrl })

        updateUserProfile({ displayName: name, photoURL: photoUrl })
            .then(() => {
                toast.success("Profile updated successfully")
            })
            .catch(e => {
                toast.error(e.message)
            })
    }

    return (

        <div className="md:min-h-screen p-4 flex flex-col items-center justify-center min-h-screen  px-5">
            <title>My-Profile</title>
            <div className="card w-full max-w-sm space-y-4 bg-white shadow-xl p-6 text-center rounded-2xl">
                {/* Profile Picture */}
                <img
                    src={photoURL}
                    alt="Profile"
                    className="w-28 h-28 mx-auto rounded-full object-cover border-4 border-pink-400"
                />

                {/* User Name */}
                <h2 className="text-2xl font-bold text-gray-800 mt-4">{displayName}</h2>

                {/* email */}
                <p className='text-sm text-gray-400'>{email}</p>


                <div className='flex justify-between gap-2 items-center'>
                    <label className='font-bold' for='photoUrl'>PhotoURL</label>
                    <input id='photoUrl' className='w-full input' type="text" value={photoURL} />
                </div>



                {/* Edit Section */}
                <div>
                    <h2 className='text-xl text-green-500 font-bold '>Edit Profile</h2>
                    <form onSubmit={handleUpdateUser} className="mt-2 space-y-3">
                        <input
                            type="text"
                            name='name'
                            placeholder="Enter your name"
                            className="input input-bordered w-full"
                        />
                        <input
                            type="text"
                            name="photo"
                            placeholder="Enter image URL"
                            className="input input-bordered w-full"
                        />

                        <div className="flex gap-3 mt-3">
                            <button
                                className="btn btn-success flex-1">Save</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

    );
};

export default MyProfile;