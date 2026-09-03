import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import CoffeeCard from './CoffeeCard';
import Banner from './Banner';
import ProductsHeader from './ProductsHeader';
import leftBg from '../assets/more/left_bg.png';
import rightBg from '../assets/more/right_bg.png';
import InstagramGallery from './InstagramGallery';
import OfferSection from './OfferSection';
import CoffeeJourney from './CoffeeJourney';
import DecorSection from './DecorSection';

const Home = () => {
    const initialCoffees = useLoaderData();

    const [coffees, setCoffees] = useState(initialCoffees)
    return (
        <div>
            <Banner></Banner>

            <div id="coffee-list" className="relative overflow-hidden">
                <img
                    src={leftBg}
                    alt=""
                    className="absolute top-30 left-0 w-24 sm:w-36 md:w-48 pointer-events-none select-none"
                />
                <img
                    src={rightBg}
                    alt=""
                    className="absolute top-1/3 right-0 w-24 sm:w-36 md:w-48 pointer-events-none select-none"
                />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-10">
                    <ProductsHeader></ProductsHeader>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        {
                            coffees.map(coffee => <CoffeeCard
                                key={coffee._id}
                                coffees={coffees}
                                setCoffees={setCoffees}
                                coffee={coffee}
                                ></CoffeeCard>)
                        }
                    </div>
                </div>
            </div>

             <InstagramGallery></InstagramGallery>
             <OfferSection></OfferSection>
             <CoffeeJourney></CoffeeJourney>
             <DecorSection></DecorSection>
        </div>
    );
};

export default Home;