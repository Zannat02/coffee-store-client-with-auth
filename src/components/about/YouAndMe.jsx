import React from 'react';
import image14 from '../../assets/more/image15.png';
import image21 from '../../assets/more/image21.png';

const YouAndMe = () => {
    return (
        <div className="w-full bg-[#F5F4F1]">
            <div className="flex flex-col md:flex-row items-stretch">

                {/* left: image14, full height across all devices */}
                <div className="relative w-full md:w-1/2 h-[80vh]">
                    <img
                        src={image14}
                        alt="Cozy coffee corner"
                        className="w-full h-full object-cover"
                    />
                    <img
                        src={image21}
                        alt="Coffee and You"
                        className="absolute top-6 sm:top-8 left-1/2 -translate-x-1/2 md:left-6 md:translate-x-0 w-16 sm:w-20 md:w-24 drop-shadow-2xl animate-you-me-fade"
                    />
                </div>

                {/* right: text */}
                <div className="w-full md:w-1/2 flex items-center justify-center px-6 sm:px-10 py-10 md:py-0">
                    <div className="max-w-md text-center md:text-left space-y-5 animate-you-me-fade">
                        <p className="text-sm sm:text-base font-semibold tracking-widest text-[#4B2E2B]/80">
                            --- Just Us ---
                        </p>
                        <h2 className="font-rancho text-3xl sm:text-4xl md:text-5xl text-[#4B2E2B] leading-tight">
                            You &amp; Me, Over Coffee
                        </h2>
                        <p className="text-[#4B2E2B]/80 text-sm sm:text-base leading-relaxed">
                            Some moments are best shared over a warm cup — quiet conversations,
                            cozy corners and a little bit of us in every sip. This is where stories
                            begin, one coffee at a time.
                        </p>
                    </div>
                </div>

            </div>

            <style>{`
                @keyframes youMeFadeUp {
                    from {
                        opacity: 0;
                        transform: translateY(24px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-you-me-fade {
                    animation: youMeFadeUp 0.8s ease-out both;
                }
            `}</style>
        </div>
    );
};

export default YouAndMe;