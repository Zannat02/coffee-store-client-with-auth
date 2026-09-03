import React from 'react';
import Swal from 'sweetalert2';


const API_URL = import.meta.env.VITE_API_URL;

const AddCoffee = () => {

    const handleAddCoffee = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newCoffee = Object.fromEntries(formData.entries())
        console.log(newCoffee);

        // send coffee data to the db
        fetch(`${API_URL}/coffees`, {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newCoffee)
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    console.log('added successfully.')

                    Swal.fire({
                        title: "Coffee added successfully!",
                        icon: "success",
                        draggable: true
                    });
                    //form.reset()
                }
            })
    }



    return (
        <div className='p-6 sm:p-12 md:p-24 bg-[#F4F3F0] -mb-10'>
            <div className='p-4 sm:p-8 md:p-12 text-center space-y-3 sm:space-y-4'>
                <h1 className='font-rancho text-4xl sm:text-5xl md:text-6xl text-[#4B2E2B]'>Add Coffee</h1>
                <p className='text-sm sm:text-base'>It is a long established fact that a reader will be distraceted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here.</p>
            </div>
            <form onSubmit={handleAddCoffee}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6'>
                    <fieldset className="fieldset  border-base-300 rounded-box   p-4">
                        <label className="label">Name</label>
                        <input type="text" className="input w-full" name='name' placeholder="Coffee Name" />

                    </fieldset>
                    <fieldset className="fieldset  border-base-300 rounded-box   p-4">
                        <label className="label">Quantity</label>
                        <input type="text" className="input w-full" name='quantity' placeholder="Quantity Name" />

                    </fieldset>
                    <fieldset className="fieldset  border-base-300 rounded-box   p-4">
                        <label className="label">Price</label>
                        <input type="text" className="input w-full" name='price' placeholder="Price" />

                    </fieldset>
                    <fieldset className="fieldset  border-base-300 rounded-box   p-4">
                        <label className="label">Taste</label>
                        <input type="text" className="input w-full" name='taste' placeholder="Taste" />

                    </fieldset>
                    <fieldset className="fieldset  border-base-300 rounded-box   p-4">
                        <label className="label">Category</label>
                        <input type="text" className="input w-full" name='category' placeholder="Coffee Category" />

                    </fieldset>
                    <fieldset className="fieldset  border-base-300 rounded-box   p-4">
                        <label className="label">Details</label>
                        <input type="text" className="input w-full" name='details' placeholder="Coffee Details" />

                    </fieldset>
                </div>

                <fieldset className="fieldset  border-base-300 rounded-box   p-4">
                    <label className="label">Photo</label>
                    <input type="text" className="input w-full" name='photo' placeholder="Photo URL" />

                </fieldset>


                <input type="submit" className='btn w-full' value="Add Coffee" />



            </form>
        </div>
    );
};

export default AddCoffee;