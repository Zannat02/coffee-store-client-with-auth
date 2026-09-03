import React from 'react';
import img9 from '../assets/cups/Rectangle 9.png';
import img10 from '../assets/cups/Rectangle 10.png';
import img11 from '../assets/cups/Rectangle 11.png';
import img12 from '../assets/cups/Rectangle 12.png';
import img13 from '../assets/cups/Rectangle 13.png';
import img14 from '../assets/cups/Rectangle 14.png';
import img15 from '../assets/cups/Rectangle 15.png';
import img16 from '../assets/cups/Rectangle 16.png';

const images = [img9, img10, img11, img12, img13, img14, img15, img16];

const InstagramGallery = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-16">

            <div className="flex flex-col items-center text-center gap-2 mb-8">
                <p className="text-[#4B2E2B] font-semibold tracking-wide">Follow Us Now</p>
                <h2 className="font-rancho text-3xl sm:text-4xl md:text-5xl text-[#4B2E2B]">
                    Follow on Instagram
                </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                {images.map((img, i) => (
                    <div key={i} className="overflow-hidden rounded-lg">
                        <img
                            src={img}
                            alt={`Instagram post ${i + 1}`}
                            className="w-full h-40 sm:h-48 md:h-52 object-cover hover:scale-110 transition-transform duration-300"
                        />
                    </div>
                ))}
            </div>

        </div>
    );
};

export default InstagramGallery;