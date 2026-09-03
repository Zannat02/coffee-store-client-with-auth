import React from 'react';
import { Heart, Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact = () => {
    return (
        <div className="w-full bg-[#F5F4F1]">
            <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16 sm:py-20 md:py-24">

                {/* Heading with heart replacing the dot of "i" */}
                <div className="flex flex-col items-center text-center gap-3 mb-12 md:mb-16">
                    <p className="text-sm sm:text-base font-semibold tracking-widest text-[#4B2E2B]/80">
                        --- Get In Touch ---
                    </p>
                    <h1 className="font-rancho text-4xl sm:text-5xl md:text-6xl text-[#4B2E2B] flex items-end">
                        Let's Say H
                        <span className="relative inline-block">
                            <Heart
                                className="absolute -top-3 sm:-top-4 md:-top-5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 fill-current"
                                style={{ color: '#E3B577' }}
                            />
                            {/* dotless i so only our heart shows as the dot */}
                            ı
                        </span>
                    </h1>
                    <p className="text-[#4B2E2B]/80 text-sm sm:text-base max-w-lg">
                        Got a question, feedback, or just want to talk coffee? We'd love to
                        hear from you.
                    </p>
                </div>

                {/* Info + Image */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

                    {/* left: contact info */}
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="btn btn-circle border-none" style={{ backgroundColor: '#E3B577' }}>
                                <Phone className="w-5 h-5 text-[#4B2E2B]" />
                            </div>
                            <div>
                                <h3 className="font-rancho text-xl text-[#4B2E2B]">Call Us</h3>
                                <p className="text-[#4B2E2B]/80 text-sm">+88 01533 333 333</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="btn btn-circle border-none" style={{ backgroundColor: '#E3B577' }}>
                                <Mail className="w-5 h-5 text-[#4B2E2B]" />
                            </div>
                            <div>
                                <h3 className="font-rancho text-xl text-[#4B2E2B]">Email Us</h3>
                                <p className="text-[#4B2E2B]/80 text-sm">info@gmail.com</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="btn btn-circle border-none" style={{ backgroundColor: '#E3B577' }}>
                                <MapPin className="w-5 h-5 text-[#4B2E2B]" />
                            </div>
                            <div>
                                <h3 className="font-rancho text-xl text-[#4B2E2B]">Visit Us</h3>
                                <p className="text-[#4B2E2B]/80 text-sm">72, Wall street, King Road, Dhaka</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="btn btn-circle border-none" style={{ backgroundColor: '#E3B577' }}>
                                <Clock className="w-5 h-5 text-[#4B2E2B]" />
                            </div>
                            <div>
                                <h3 className="font-rancho text-xl text-[#4B2E2B]">Opening Hours</h3>
                                <p className="text-[#4B2E2B]/80 text-sm">Every day: 8:00 AM - 10:00 PM</p>
                            </div>
                        </div>
                    </div>

                    {/* right: coffee shop image */}
                    <div className="overflow-hidden rounded-lg shadow-md h-72 sm:h-96 lg:h-[420px]">
                        <img
                            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80"
                            alt="Our cozy coffee shop"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contact;