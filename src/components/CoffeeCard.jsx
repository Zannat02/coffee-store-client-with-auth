import React, { use } from 'react';
import { useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

const CoffeeCard = ({ coffee, coffees, setCoffees }) => {

    const { _id, name, price, quantity, photo } = coffee;
    const { user } = use(AuthContext);
    const navigate = useNavigate();

    const requireAuth = (action) => {
        if (!user) {
            navigate('/signin');
            return;
        }
        action();
    }

    const handleDelete = (_id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`${API_URL}/coffees/${_id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your Coffee has been deleted.",
                                icon: "success"
                            });
                            const remainingCoffees = coffees.filter(cof => cof._id !== _id);
                            setCoffees(remainingCoffees);
                        }
                    })
            }
        });
    }

    return (
        <div className="card card-side bg-[#F5F4F1] shadow-sm">
            <figure className='m-4 sm:m-7'>
                <img
                    src={photo}
                    alt={name}
                    className="w-20 h-20 sm:w-28 sm:h-28 object-cover rounded" />
            </figure>
            <div className="flex flex-col sm:flex-row mr-3 sm:mr-6 w-full justify-between py-4 sm:py-7">
                <div className='p-4 sm:p-3'>
                    <h2 className="font-rancho text-xl text-[#4B2E2B]">{name}</h2>
                    <p>Price : {price}</p>
                    <p>Quantity : {quantity}</p>
                </div>
                <div className="card-actions justify-end items-center px-4 sm:px-0">
                    <div className="join join-horizontal sm:join-vertical space-x-2 sm:space-x-0 sm:space-y-3">
                        <button
                            onClick={() => requireAuth(() => navigate(`/coffee/${_id}`))}
                            className="btn btn-square join-item border-none"
                            style={{ backgroundColor: '#E3B577' }}
                        >
                            <Eye className="w-4 h-4 text-[#4B2E2B]" />
                        </button>
                        <button
                            onClick={() => requireAuth(() => navigate(`/updateCoffee/${_id}`))}
                            className="btn btn-square join-item border-none"
                            style={{ backgroundColor: '#3C393B' }}
                        >
                            <Pencil className="w-4 h-4 text-white" />
                        </button>
                        <button
                            onClick={() => requireAuth(() => handleDelete(_id))}
                            className="btn btn-square join-item border-none btn-error"
                        >
                            <Trash2 className="w-4 h-4 text-white" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoffeeCard;