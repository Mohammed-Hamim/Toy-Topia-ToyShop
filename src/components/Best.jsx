import React from 'react';

const Best = () => {
    return (
         <div className="max-w-6xl mx-auto px-4 text-center">
                    
                    <h2 className="text-4xl md:text-5xl font-bold text-pink-600 mb-6">
                        Why Toy-Topia is the Best for Kids
                    </h2>
                
                
                    <p className="text-gray-700 text-lg md:text-xl mb-12">
                        We bring joy, creativity, and learning together in every toy! Discover why families love our collection.
                    </p>

                   
                   
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow">
                            <h3 className="text-xl font-bold text-pink-500 mb-2">Top Quality Toys</h3>
                            <p className="text-gray-600">Only premium, safe, and durable toys for your little ones.</p>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow">
                            <h3 className="text-xl font-bold text-pink-500 mb-2">Educational & Fun</h3>
                            <p className="text-gray-600">Toys that spark creativity, learning, and endless fun at the same time.</p>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow">
                            <h3 className="text-xl font-bold text-pink-500 mb-2">Trusted Local Sellers</h3>
                            <p className="text-gray-600">Support local businesses while giving your kids the best playtime experience.</p>
                        </div>
                    </div>
                </div>
    );
};

export default Best;