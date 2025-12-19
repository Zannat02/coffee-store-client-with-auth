

import React from 'react';
import { useLoaderData } from 'react-router';
import bgImg from '../assets/more/11.png';

const CoffeeDetails = () => {

  const coffee = useLoaderData();

  const {
    name,
    price,
    quantity,
    taste,
    category,
    details,
    photo
  } = coffee;

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="max-w-5xl mx-auto p-10">
        <div className="bg-[#F5F4F1] rounded-lg shadow-md p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

            {/* Left Side Image */}
            <div>
              <img
                src={photo}
                alt={name}
                className="w-full rounded-lg"
              />
            </div>

            {/* Right Side Details */}
            <div className="space-y-3">
              <h2 className="text-3xl font-semibold">{name}</h2>
              <p><span className="font-semibold">Price:</span> {price}</p>
              <p><span className="font-semibold">Quantity:</span> {quantity}</p>
              <p><span className="font-semibold">Taste:</span> {taste}</p>
              <p><span className="font-semibold">Category:</span> {category}</p>
              <p><span className="font-semibold">Details:</span> {details}</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default CoffeeDetails;

