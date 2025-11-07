import React from 'react';
import { FaStar } from 'react-icons/fa';
import { useLoaderData, useParams } from 'react-router';
import { toast } from 'react-toastify';

const ToyDetails = () => {
    const toys = useLoaderData()
    // console.log(toys)
    const { id } = useParams()
    // console.log(id)

    const toy = toys.find(toy => toy.toyId == id) || []

    const { subCategory, description, availableQuantity, toyName, pictureURL, sellerName, rating, sellerEmail, price } = toy;


    // handle try now
    const handleTryNow = (e) => {
        e.preventDefault()
        toast.success("Get ready for some toy-tastic fun! 🎈")
    }
    return (
        <div className='w-11/12 mx-auto gap-4 flex   justify-between items-center'>
            <title>Toy-Details</title>


            <div className=" w-[90%] 
             mx-auto bg-white shadow-lg rounded-2xl overflow-hidden mt-10 p-6 flex flex-col md:flex-row gap-6">
                {/* Toy Image */}
                <div className="flex-1   p-3   rounded-md flex justify-center items-center">
                    <img
                        src={pictureURL}
                        alt={toyName}
                        className="w-full  object-contain rounded-xl"
                    />
                </div>
                {/* divider */}
                <div className='divider divider-horizontal divider-secondary'></div>

                {/* Toy Information */}
                <div className="flex-1 space-y-4 mt-6 md:mt-0">
                    <h2 className="text-3xl font-bold text-pink-600">{toyName}</h2>
                    <p className="text-gray-600 text-sm">Category: {subCategory}</p>

                    <div className="flex items-center gap-2">
                        <FaStar className="text-yellow-400" />
                        <span className="text-gray-700 font-medium">{rating}</span>
                    </div>

                    <p className="text-gray-700 leading-relaxed">{description}</p>

                    <div className="grid grid-cols-2 gap-3 mt-4">
                        <div>
                            <p className="text-gray-500 text-sm">Price</p>
                            <h4 className="text-xl font-semibold text-green-500">${price}</h4>
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm">Available Quantity</p>
                            <h4 className="text-xl font-semibold text-blue-500">
                                {availableQuantity}
                            </h4>
                        </div>
                    </div>

                    {/* seller information */}
                    <div className="border-t border-gray-200 pt-4 mt-4">
                        <p className="font-semibold text-gray-800">Seller Information</p>
                        <p className="text-sm text-gray-600">👤 {sellerName}</p>
                        <p className="text-sm text-gray-600">📧 {sellerEmail}</p>
                    </div>

                    <div className=" border-t-1 border-gray-200"></div>
                    {/* try now form */}
                    <form onSubmit={handleTryNow} className=" w-full  border-gray-200   ">
                        <div className="card-body">
                            <fieldset className="fieldset">

                                <label className="label">Name</label>
                                <input type="Name" className="input w-full" placeholder="Name" required />

                                <label className="label">Email</label>
                                <input type="email" className="input w-full" placeholder="Email" required />

                                <button className="btn bg-pink-500 hover:bg-pink-600 text-white font-bold mt-4">Try Now</button>
                            </fieldset>
                        </div>
                    </form>
                </div>
            </div>






        </div>
    );
};

export default ToyDetails;