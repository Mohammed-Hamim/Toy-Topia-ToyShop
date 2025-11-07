import React, { Suspense, use } from 'react';
import ToyCard from '../components/ToyCard';
import { useLoaderData } from 'react-router';
import SwiperSlider from '../components/SwiperSlider';
import ReviewCard from '../components/ReviewCard';
import Best from '../components/Best';




const Home = () => {


    const toys = useLoaderData()
    const popularToys = toys.slice(0, 6)
    // console.log(popularToys)
    return (
        <div className='w-11/12 mx-auto'>
            <title>Toy-Topia-Home</title>

            {/*hero slider */}
            <section className='my-10 md:p-3  min-h-100 lg:min-h-screen border  border-pink-500 rounded-md'>

                <Suspense fallback={<span className='loading loading-bars'></span>}>
                    <SwiperSlider></SwiperSlider>
                </Suspense>
            </section>
            {/* Popular Toys */}
            <section className='my-10   p-5 rounded-md'>
                <div className='mb-10'>
                    <h2 className='text-3xl font-bold text-center text-pink-600'>Popular Toys</h2>
                    <p className='text-gray-950 text-center max-w-[500px] mx-auto my-4'>Discover our top-rated toys that kids love! Explore fun, creativity, and learning with every pick from our Popular Toys collection.</p>
                </div>
                <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {
                        popularToys.map(toy => <ToyCard key={toy.toyId} toy={toy}></ToyCard>)
                    }
                </div>
            </section>

            {/* why we are best */}
            <section>
                <Best></Best>
            </section>

            {/* review section  */}
            <section className=' px-5 py-10   '>
                <h2 className='text-pink-800 text-3xl font-bold text-center mb-8'> What Our Customers Say</h2>
                <Suspense fallback={<span className='loading loading-bars'></span>}>
                    <ReviewCard></ReviewCard>
                </Suspense>
            </section>
        </div>


    );
};

export default Home;