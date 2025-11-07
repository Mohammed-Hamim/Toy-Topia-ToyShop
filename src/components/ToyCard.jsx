import React from 'react';
import { Link } from 'react-router';

const ToyCard = ({ toy }) => {
    const { toyId, availableQuantity, toyName, price, rating, pictureURL, } = toy;

    return (


        <div key={toy.toyId} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-4 space-y-5">
            <img src={pictureURL} alt={toyName} className="h-40 w-full object-cover rounded-lg" />
            <h3 className="text-lg font-semibold ">{toyName}</h3>

            <div className="flex justify-between items-center mt-2">
                <span className="font-bold text-pink-500">${price}</span>
                <span className="flex items-center text-yellow-400">
                    ⭐ {rating}
                </span>
            </div>
            <div className='flex justify-between items-center '>
                <p className='font-bold'>Quantity : <span className='text-blue-800'>
                    {availableQuantity}</span></p>
                <div>
                    <Link to={`/toyDetails/${toyId}`} className=" px-4 w-full bg-pink-500 hover:bg-pink-600 text-white rounded-lg py-2 font-medium">
                        View Details
                    </Link>
                </div>
            </div>
        </div>




    );
};

export default ToyCard;