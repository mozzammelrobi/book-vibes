
import React from 'react';
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 px-6">
            <div className="text-center max-w-xl">

                {/* Error Code */}
                <h1 className="text-[150px] md:text-[200px] font-black leading-none 
                    bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 
                    bg-clip-text text-transparent">
                    404
                </h1>

                {/* Content */}
                <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">
                    Oops! Page Not Found
                </h2>

                <p className="text-slate-400 mt-4 text-lg leading-relaxed">
                    The page you're looking for might have been removed,
                    had its name changed, or is temporarily unavailable.
                </p>

                {/* Button */}
                <div className="mt-8">
                    <Link
                        to="/"
                        className="inline-block px-8 py-3 rounded-xl
                        bg-gradient-to-r from-indigo-500 to-purple-600
                        text-white font-semibold shadow-lg shadow-purple-500/20
                        hover:scale-105 hover:shadow-purple-500/40
                        transition duration-300"
                    >
                        ← Back to Home
                    </Link>
                </div>

                <p className="text-slate-600 text-sm mt-12">
                    ERROR CODE: 404 | LOST IN SPACE
                </p>

            </div>
        </div>
    );
};

export default ErrorPage;
