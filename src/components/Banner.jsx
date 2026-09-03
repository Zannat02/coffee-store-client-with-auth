import React from 'react';
import bannerBg from '../assets/more/bannar.png';
import icon1 from '../assets/icons/1.png';
import icon2 from '../assets/icons/2.png';
import icon3 from '../assets/icons/3.png';
import icon4 from '../assets/icons/4.png';

const features = [
    {
        icon: icon1,
        title: 'Awesome Aroma',
        desc: 'You will definitely be a fan of the design & aroma of your coffee'
    },
    {
        icon: icon2,
        title: 'High Quality',
        desc: 'We served the coffee to you maintaining the best quality'
    },
    {
        icon: icon3,
        title: 'Pure Grades',
        desc: 'The coffee is made of the green coffee beans which you will love'
    },
    {
        icon: icon4,
        title: 'Proper Roasting',
        desc: 'Your coffee is brewed by first roasting the green coffee beans'
    },
];

const Banner = () => {

    const handleLearnMore = () => {
        const coffeeSection = document.getElementById('coffee-list');
        coffeeSection?.scrollIntoView({ behavior: 'smooth' });
    }

    return (
        <div>
            {/* Banner Section - full width */}
            <div
                className="w-full bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${bannerBg})` }}
            >
                <div className="max-w-7xl mx-auto px-6 sm:px-10 py-20 sm:py-28 md:py-36 flex justify-end">
                    <div className="max-w-xl space-y-5">
                        <h1 className="font-rancho text-3xl sm:text-2xl md:text-4xl text-white leading-tight">
                            Would you like a Cup of Delicious Coffee?
                        </h1>
                        <p className="text-white text-sm sm:text-base leading-relaxed">
                            It's coffee time - Sip &amp; Savor - Relaxation in every sip! Get the
                            nostalgia back!! Your companion of every moment!!! Enjoy the beautiful
                            moments and make them memorable.
                        </p>
                        <button
                            onClick={handleLearnMore}
                            className="btn border-none text-[#4B2E2B] font-rancho text-lg px-8 transition-transform duration-200 hover:scale-105 hover:brightness-110"
                            style={{ backgroundColor: '#E3B577' }}
                        >
                            Learn More
                        </button>
                    </div>
                </div>
            </div>

            {/* Features Section - full width bg, left aligned */}
            <div className="w-full" style={{ backgroundColor: '#ECEAE3' }}>
                <div className="max-w-7xl mx-auto px-6 sm:px-10 py-14 md:py-16">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                        {features.map((f, i) => (
                            <div key={i} className="flex flex-col items-start text-left space-y-3">
                                <img src={f.icon} alt={f.title} className="w-12 h-12 md:w-14 md:h-14 object-contain" />
                                <h3 className="font-rancho text-2xl text-[#4B2E2B]">
                                    {f.title}
                                </h3>
                                <p className="text-[#4B2E2B] text-sm leading-relaxed">
                                    {f.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;