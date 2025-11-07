import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { Link } from 'react-router';

const Footer = () => {
    return (
        <footer className="bg-pink-100 mt-10 text-gray-700  border-t-2 border-pink-300">
            <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

                <div>
                    <h2 className="text-2xl font-bold text-pink-600 mb-2">ToyTopia</h2>
                    <p className="text-sm leading-relaxed">
                        A vibrant marketplace where families discover joyful, local-made toys.
                        Explore, play, and bring smiles home every day!
                    </p>
                </div>


                <div>
                    <h3 className="text-lg font-semibold text-pink-600 mb-3">Quick Links</h3>
                    <ul className="space-y-2">
                        <li>
                            <Link to="/terms" className="hover:text-pink-500">Terms & Conditions</Link>
                        </li>
                        <li>
                            <Link to="/privacy" className="hover:text-pink-500">Privacy Policy</Link>
                        </li>
                        <li>
                            <Link to="/about" className="hover:text-pink-500">About Us</Link>
                        </li>
                        <li>
                            <Link to="/contact" className="hover:text-pink-500">Contact Us</Link>
                        </li>
                    </ul>
                </div>


                <div>
                    <h3 className="text-lg font-semibold text-pink-600 mb-3">Follow Us</h3>
                    <div className="flex space-x-4 text-2xl">
                        <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-pink-500">
                            <FaFacebook />
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-pink-500">
                            <FaInstagram />
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-pink-500">
                            <FaTwitter />
                        </a>
                        <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-pink-500">
                            <FaYoutube />
                        </a>
                    </div>
                </div>
            </div>


            <div className="bg-pink-200 py-3 text-center text-sm text-gray-600">
                © {new Date().getFullYear()} ToyTopia — All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;