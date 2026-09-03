import React from 'react';
import penutBg from '../assets/more/penut.jpg';
import mugImg from '../assets/more/mug.png';

const DecorSection = () => {
    return (
        <div
            className="relative w-full bg-cover bg-center bg-no-repeat overflow-hidden"
            style={{ backgroundImage: `url(${penutBg})` }}
        >
            <div className="max-w-7xl mx-auto relative min-h-[320px] sm:min-h-[400px] md:min-h-[480px] flex items-center">

                {/* left: text */}
                <div className="flex-1 text-center lg:text-left px-6 sm:px-10 py-16 lg:pr-72">
                    <p className="text-sm sm:text-base font-semibold tracking-widest text-white/90">
                        ROASTED WITH PASSION
                    </p>
                    <h2 className="font-rancho text-3xl sm:text-4xl md:text-5xl text-white mt-2 leading-tight">
                        A Little Break, A Lot of Flavor
                    </h2>
                    <p className="text-white/80 text-sm sm:text-base mt-4 max-w-md mx-auto lg:mx-0">
                        Take a moment, breathe in the aroma, and enjoy every sip of your
                        favorite coffee.
                    </p>
                </div>

                {/* right: mug pinned to right edge, full section height - lg and up only */}
                <img
                    src={mugImg}
                    alt="Coffee mug"
                    className="hidden lg:block absolute right-0 top-0 h-full w-auto object-contain drop-shadow-2xl"
                />

            </div>
        </div>
    );
};

export default DecorSection;