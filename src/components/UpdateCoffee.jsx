import React from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';
 

const API_URL = import.meta.env.VITE_API_URL;

const UpdateCoffee = () => {
    const { _id, name, quantity, price, taste, category, details, photo } = useLoaderData();

    const handleUpdateCoffee = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updatedCoffee = Object.fromEntries(formData.entries())
        console.log(updatedCoffee);


        // send updated coffee to the db
        fetch(`${API_URL}/coffees/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedCoffee)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data)
                if (data.modifiedCount) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Coffee updated successfully .",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })
    }




    return (
        <div className='p-6 sm:p-12 md:p-24 bg-[#F4F3F0] -mb-10'>
            <div className='p-4 sm:p-8 md:p-12 text-center space-y-3 sm:space-y-4'>
                <h1 className='font-rancho text-4xl sm:text-5xl md:text-6xl text-[#4B2E2B]'>Update Coffee</h1>

            </div>
            <form onSubmit={handleUpdateCoffee}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6'>
                    <fieldset className="fieldset  border-base-300 rounded-box   p-4">
                        <label className="label">Name</label>
                        <input type="text" className="input w-full" name='name' defaultValue={name} placeholder="Coffee Name" />

                    </fieldset>
                    <fieldset className="fieldset  border-base-300 rounded-box   p-4">
                        <label className="label">Quantity</label>
                        <input type="text" className="input w-full" name='quantity' defaultValue={quantity} placeholder="Quantity Name" />

                    </fieldset>
                    <fieldset className="fieldset  border-base-300 rounded-box   p-4">
                        <label className="label">Price</label>
                        <input type="text" className="input w-full" name='price' defaultValue={price} placeholder="Price" />

                    </fieldset>
                    <fieldset className="fieldset  border-base-300 rounded-box   p-4">
                        <label className="label">Taste</label>
                        <input type="text" className="input w-full" name='taste' defaultValue={taste} placeholder="Taste" />

                    </fieldset>
                    <fieldset className="fieldset  border-base-300 rounded-box   p-4">
                        <label className="label">Category</label>
                        <input type="text" className="input w-full" name='category' defaultValue={category} placeholder="Coffee Category" />

                    </fieldset>
                    <fieldset className="fieldset  border-base-300 rounded-box   p-4">
                        <label className="label">Details</label>
                        <input type="text" className="input w-full" name='details' defaultValue={details} placeholder="Coffee Details" />

                    </fieldset>
                </div>

                <fieldset className="fieldset  border-base-300 rounded-box   p-4">
                    <label className="label">Photo</label>
                    <input type="text" className="input w-full" name='photo' defaultValue={photo} placeholder="Photo URL" />

                </fieldset>


                <input type="submit" className='btn w-full' value="Update Coffee" />



            </form>
        </div>
    );
};

export default UpdateCoffee;