import React from 'react';
import packet1 from '../assets/more/coffee_packet1.png';
import packet2 from '../assets/more/coffee_packet2.png';

const OfferSection = () => {
    return (
        <div className="w-full" style={{ backgroundColor: '#4B2E2B' }}>
            <div className="max-w-7xl mx-auto px-6 sm:px-10 py-14 md:py-20">
                <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-16">

                   
                    <div className="flex-1 flex items-center justify-center gap-4 sm:gap-6">
                        <img
                            src={packet1}
                            alt="Coffee packet"
                            className="w-28 sm:w-40 md:w-48 -rotate-6 drop-shadow-2xl"
                        />
                        <img
                            src={packet2}
                            alt="Coffee packet"
                            className="w-28 sm:w-40 md:w-48 rotate-6 -translate-y-4 drop-shadow-2xl"
                        />
                    </div>

                   
                    <div className="flex-1 text-center lg:text-left space-y-4">
                        <p className="text-sm sm:text-base font-semibold tracking-widest" style={{ color: '#E3B577' }}>
                            LIMITED TIME OFFER
                        </p>
                        <h2 className="font-rancho text-4xl sm:text-5xl md:text-6xl text-white leading-tight">
                            Get 25% Off on Your First Order
                        </h2>
                        <p className="text-white/80 text-sm sm:text-base max-w-md mx-auto lg:mx-0">
                            Freshly roasted coffee beans, packed with love and delivered right to
                            your doorstep. Grab the offer before it brews away!
                        </p>
                        <button
                            className="btn border-none text-[#4B2E2B] font-rancho text-lg px-8 mt-2 hover:scale-105 hover:brightness-110 transition-transform duration-200"
                            style={{ backgroundColor: '#E3B577' }}
                        >
                            Order Now
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default OfferSection;