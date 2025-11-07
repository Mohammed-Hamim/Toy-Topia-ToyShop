
import React from 'react';
import { useLoaderData } from 'react-router';
import ToyCard from '../components/ToyCard';

const AllToys = () => {
    const toys = useLoaderData()

    return (
        <div className='w-11/12 mx-auto'>
            <title>All-Toys</title>
            <div className='my-10'>
                <h2 className='text-center text-2xl font-bold text-pink-600'>Endless Fun Awaits — Find Your Child’s Next Favorite Toy!</h2>
                <p className='text-center mx-auto mt-3 max-w-[900px] text-gray-500 font-semibold'>Dive into our colorful collection of toys from local sellers! From building blocks to cuddly bears, explore a world full of creativity, laughter, and learning. Every toy has a story — come find the one that will make your little one smile today.</p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {
                    toys.map(toy => <ToyCard key={toy.toyId} toy={toy}></ToyCard>)
                }
            </div>

        </div>
    );
};

export default AllToys;