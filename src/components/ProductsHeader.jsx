import React from 'react';
import { Link } from 'react-router';
import { Coffee } from 'lucide-react';
import { use } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router';

const ProductsHeader = () => {
    const { user } = use(AuthContext);
    const navigate = useNavigate();

    const handleAddCoffeeClick = (e) => {
        if (!user) {
            e.preventDefault();
            navigate('/signin');
        }
    }

    return (
        <div className="flex flex-col items-center text-center gap-2 px-4">
            <p className="text-[#4B2E2B] font-semibold tracking-wide">--- Sip &amp; Savor ---</p>
            <h2 className="font-rancho text-3xl sm:text-4xl md:text-5xl text-[#4B2E2B]">
                Our Popular Products
            </h2>
            <Link to="/addCoffee" onClick={handleAddCoffeeClick}>
                <button
                    className="btn mt-3 border-2 text-[#4B2E2B] font-rancho text-lg gap-2 px-6"
                    style={{ backgroundColor: '#E3B577', borderColor: '#4B2E2B' }}
                >
                    Add Coffee
                    <Coffee className="w-5 h-5" />
                </button>
            </Link>
        </div>
    );
};

export default ProductsHeader;