import React from 'react';
import mug from '../assets/more/coffee_mug.png';
import pouringDark from '../assets/more/Coffee pouring_b.png';
import pouringLight from '../assets/more/Coffee pouring-w.png';
import cupPlate from '../assets/more/Cup-plate.png';

const steps = [
    { img: mug, title: 'Brewed Fresh', desc: 'Every cup starts with freshly ground beans' },
    { img: pouringDark, title: 'Slow Poured', desc: 'Poured with care for the perfect balance' },
    { img: pouringLight, title: 'Rich Aroma', desc: 'A smooth aroma that fills the room' },
    { img: cupPlate, title: 'Served with Love', desc: 'Presented just the way you love it' },
];

const CoffeeJourney = () => {
    return (
        <div className="w-full" style={{ backgroundColor: '#ECEAE3' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20">

                <div className="flex flex-col items-center text-center gap-2 mb-10">
                    <p className="text-[#4B2E2B] font-semibold tracking-wide">--- From Bean to Cup ---</p>
                    <h2 className="font-rancho text-3xl sm:text-4xl md:text-5xl text-[#4B2E2B]">
                        Our Coffee Journey
                    </h2>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                    {steps.map((s, i) => (
                        <div key={i} className="flex flex-col items-center text-center gap-3">
                            <div className="w-full aspect-square rounded-full overflow-hidden bg-white shadow-md flex items-center justify-center p-4">
                                <img
                                    src={s.img}
                                    alt={s.title}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <h3 className="font-rancho text-xl text-[#4B2E2B]">{s.title}</h3>
                            <p className="text-[#4B2E2B] text-xs sm:text-sm">{s.desc}</p>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default CoffeeJourney;