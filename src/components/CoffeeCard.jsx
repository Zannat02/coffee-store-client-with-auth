import React from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';


const API_URL = import.meta.env.VITE_API_URL;

const CoffeeCard = ({ coffee, coffees, setCoffees }) => {

    const { _id, name, price, quantity, photo } = coffee;

    const handleDelete = (_id) => {
        console.log(_id);

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            console.log(result.isConfirmed)
            if (result.isConfirmed) {

                // start deleting the coffee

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
                            //remove the coffee from the state
                            const remainingCoffees = coffees.filter(cof => cof._id !== _id);
                            setCoffees(remainingCoffees);
                        }
                    })



            }
        });

    }






    return (
        <div className="card card-side bg-[#F5F4F1] shadow-sm">
            <figure className='m-7 '>
                <img
                    src={photo}
                    alt="Movie" />
            </figure>
            <div className="flex mr-6 w-full justify-between mt-12">
                <div className='p-7'>
                    <h2 className="">{name}</h2>
                    <p>Price : {price}</p>
                    <p>Quantity : {quantity}</p>
                </div>
                <div className="card-actions justify-end">
                    <div className="join join-vertical space-y-3">
                        <Link to={`/coffee/${_id}`}>
                            <button className="btn join-item">View</button></Link>
                        <Link to={`updateCoffee/${_id}`}>
                            <button className="btn join-item">Edit</button></Link>
                        <button onClick={() => handleDelete(_id)} className="btn join-item">X</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoffeeCard;