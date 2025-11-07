import React, { use } from 'react';

const customerReviewPromise = fetch('/review.json').then(res => res.json())


const ReviewCard = () => {
    const customerReview = use(customerReviewPromise)
    return (
        <div className='grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3'>
            {
                customerReview.map((customer, index) =>
                    <div key={index} customer={customer} className="bg-white shadow-lg rounded-xl p-6  mx-auto">
                        {/* Customer Image and Name */}
                        <div className="flex items-center space-x-4">
                            <img
                                src={customer.imageURL}
                                alt={customer.name}
                                className="w-16 h-16 rounded-full object-cover border-2 border-pink-500"
                            />
                            <div>
                                <h3 className="text-lg font-bold text-gray-800">{customer.name}</h3>
                                <p className="text-yellow-400 font-semibold">
                                    {"⭐".repeat(customer.rating) }
                                </p>
                            </div>
                        </div>

                        {/* Review */}
                        <p className="mt-4 max-w-[350px] text-gray-600 text-sm">{customer.review}</p>
                    </div>
                )
            }
        </div>


    );
};

export default ReviewCard;