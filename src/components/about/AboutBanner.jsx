import React from 'react';
import aboutBg from '../../assets/more/about.jpg';

const AboutBanner = () => {
    return (
        <div
            className="w-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${aboutBg})` }}
        >
            <div className="max-w-7xl mx-auto px-6 sm:px-10 py-20 sm:py-28 md:py-36 flex justify-end">
                <div className="max-w-xl text-right sm:text-left space-y-5">
                    <p className="text-sm sm:text-base font-semibold tracking-widest text-white/90">
                        ABOUT US
                    </p>
                    <h1 className="font-rancho text-3xl sm:text-4xl md:text-5xl text-white leading-tight">
                        Brewing Happiness, One Cup at a Time
                    </h1>
                    <p className="text-white text-sm sm:text-base leading-relaxed">
                        Welcome to Espresso Emporium — your cozy corner for freshly roasted,
                        carefully sourced coffee. From single-origin beans to rich blends, we
                        handpick every batch to bring you the perfect balance of aroma, taste
                        and quality. Whether you're grabbing a quick espresso or exploring new
                        flavors, we're here to make every sip memorable. Join our community of
                        coffee lovers and discover your next favorite brew.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AboutBanner;