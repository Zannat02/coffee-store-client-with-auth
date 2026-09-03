import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import footerBg from '../assets/more/footer.jpg';
import penutBg from '../assets/more/penut.jpg';
import logo from '../assets/more/logo1.png';

const textColor = '#331A15';

// small inline brand icons (lucide-react no longer ships brand/social icons)
const FacebookIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z" />
    </svg>
);
const TwitterIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M22 5.9c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.6a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5v.1c0 2 1.4 3.6 3.3 4a4.1 4.1 0 0 1-1.9.1 4.1 4.1 0 0 0 3.8 2.8A8.2 8.2 0 0 1 2 18.4a11.6 11.6 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.1z" />
    </svg>
);
const InstagramIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 2c2.7 0 3.1 0 4.1.1 1.1 0 1.8.2 2.5.5.7.3 1.2.6 1.8 1.2.6.6.9 1.1 1.2 1.8.3.7.5 1.4.5 2.5.1 1 .1 1.4.1 4.1s0 3.1-.1 4.1c0 1.1-.2 1.8-.5 2.5-.3.7-.6 1.2-1.2 1.8-.6.6-1.1.9-1.8 1.2-.7.3-1.4.5-2.5.5-1 .1-1.4.1-4.1.1s-3.1 0-4.1-.1c-1.1 0-1.8-.2-2.5-.5-.7-.3-1.2-.6-1.8-1.2-.6-.6-.9-1.1-1.2-1.8-.3-.7-.5-1.4-.5-2.5C2 15.1 2 14.7 2 12s0-3.1.1-4.1c0-1.1.2-1.8.5-2.5.3-.7.6-1.2 1.2-1.8C4.4 3 4.9 2.7 5.6 2.4c.7-.3 1.4-.5 2.5-.5C9.1 2 9.5 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.2-8.4a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0z" />
    </svg>
);
const LinkedinIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.3 18v-7.4H5.9V18h2.4zM7.1 9.6c.8 0 1.4-.6 1.4-1.4 0-.8-.6-1.4-1.4-1.4-.8 0-1.4.6-1.4 1.4 0 .8.6 1.4 1.4 1.4zM18.5 18v-4.1c0-2.2-1.2-3.2-2.7-3.2-1.3 0-1.8.7-2.1 1.2V10.6h-2.4c0 .6 0 7.4 0 7.4h2.4v-4.1c0-.2 0-.4.1-.6.2-.4.6-.9 1.4-.9.9 0 1.3.7 1.3 1.7V18h2.4z" />
    </svg>
);

const Footer = () => {

    const handleSendMessage = (e) => {
        e.preventDefault();
        e.target.reset();
    }

    return (
        <footer>
            <div
                className="bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${footerBg})` }}
            >
                <div className="max-w-7xl mx-auto px-6 sm:px-10 py-14 md:py-20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                        {/* left side */}
                        <div className="space-y-4">
                            <img src={logo} alt="Espresso Emporium logo" className="w-14 h-14" />
                            <h3 className="font-rancho text-3xl" style={{ color: textColor }}>
                                Espresso Emporium
                            </h3>
                            <p className="text-sm max-w-sm" style={{ color: textColor }}>
                                Always ready to be your friend. Come &amp; Contact with us to share
                                your memorable moments, to share with your best companion.
                            </p>

                            <div className="flex items-center gap-3 pt-1">
                                <a href="#" className="btn btn-circle btn-sm border" style={{ borderColor: textColor, color: textColor }}>
                                    <FacebookIcon />
                                </a>
                                <a href="#" className="btn btn-circle btn-sm border" style={{ borderColor: textColor, color: textColor }}>
                                    <TwitterIcon />
                                </a>
                                <a href="#" className="btn btn-circle btn-sm border" style={{ borderColor: textColor, color: textColor }}>
                                    <InstagramIcon />
                                </a>
                                <a href="#" className="btn btn-circle btn-sm border" style={{ borderColor: textColor, color: textColor }}>
                                    <LinkedinIcon />
                                </a>
                            </div>

                            <h4 className="font-rancho text-2xl pt-3" style={{ color: textColor }}>
                                Get in Touch
                            </h4>

                            <div className="space-y-2">
                                <p className="flex items-center gap-2 text-sm" style={{ color: textColor }}>
                                    <Phone className="w-4 h-4 shrink-0" />
                                    +88 01533 333 333
                                </p>
                                <p className="flex items-center gap-2 text-sm" style={{ color: textColor }}>
                                    <Mail className="w-4 h-4 shrink-0" />
                                    info@gmail.com
                                </p>
                                <p className="flex items-center gap-2 text-sm" style={{ color: textColor }}>
                                    <MapPin className="w-4 h-4 shrink-0" />
                                    72, Wall street, King Road, Dhaka
                                </p>
                            </div>
                        </div>

                        {/* right side */}
                        <div className="space-y-4">
                            <h4 className="font-rancho text-3xl" style={{ color: textColor }}>
                                Connect with Us
                            </h4>

                            <form onSubmit={handleSendMessage} className="space-y-3">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Name"
                                    required
                                    className="input input-bordered w-full bg-transparent"
                                    style={{ borderColor: textColor, color: textColor }}
                                />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    required
                                    className="input input-bordered w-full bg-transparent"
                                    style={{ borderColor: textColor, color: textColor }}
                                />
                                <textarea
                                    name="message"
                                    placeholder="Message"
                                    required
                                    rows={4}
                                    className="textarea textarea-bordered w-full bg-transparent"
                                    style={{ borderColor: textColor, color: textColor }}
                                ></textarea>

                                <button
                                    type="submit"
                                    className="btn bg-transparent border gap-2 hover:bg-black/5"
                                    style={{ borderColor: textColor, color: textColor }}
                                >
                                    <Send className="w-4 h-4" />
                                    Send Message
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </div>

            {/* bottom bar */}
            <div
                className="bg-cover bg-center bg-no-repeat py-4"
                style={{ backgroundImage: `url(${penutBg})` }}
            >
                <p className="text-center text-white text-sm">
                    Copyright Espresso Emporium ! All Rights Reserved
                </p>
            </div>
        </footer>
    );
};

export default Footer;