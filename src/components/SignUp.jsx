import React, { use } from 'react';
import { AuthContext } from '../context/AuthContext';
import Swal from 'sweetalert2';


const API_URL = import.meta.env.VITE_API_URL;

const SignUp = () => {


    const { createUser } = use(AuthContext)

    console.log(createUser)

    const handleSignUp = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const { email, password, ...restFormData } = Object.fromEntries(formData.entries());



       

        //create user in the firebase
        createUser(email, password)
            .then(result => {
                console.log(result.user);

                const userProfile = {
                    email,
                    ...restFormData,
                    creationTime: result.user?.metadata?.creationTime,
                    lastSignInTime: result.user?.metadata?.lastSignInTime
                }
              

                //save profile info in the db
                fetch(`${API_URL}/users`, {
                    method: 'POST',
                    headers: {
                        'content-type': 'application/json'
                    },
                    body: JSON.stringify(userProfile)
                })
                    .then(res => res.json())
                    .then(data => {
                        // console.log('after profile save', data)
                        if (data.insertedId) {
                            Swal.fire({
                                position: "top-end",
                                icon: "success",
                                title: "Your profile has created",
                                showConfirmButton: false,
                                timer: 1500
                            });
                        }
                    })
            })
            .catch(error => {
                console.log(error)
            })

    }

    return (

        <div className="card bg-base-100  max-w-sm  mt-10 mx-auto shrink-0 shadow-2xl">
            <h1 className="text-5xl font-bold">Sign Up now!</h1>
            <div className="card-body">
                <form onSubmit={handleSignUp} className="fieldset">
                    <label className="label">Name</label>
                    <input type="text" name='name' className="input" placeholder="Name" />
                    <label className="label">Address</label>
                    <input type="text" name='address' className="input" placeholder="address" />
                    <label className="label">Phone</label>
                    <input type="text" name='phone' className="input" placeholder="Phone Number" />
                    <label className="label">Photo</label>
                    <input type="text" name='photo' className="input" placeholder="Photo URL" />
                    <label className="label">Email</label>
                    <input type="email" name='email' className="input" placeholder="Email" />
                    <label className="label">Password</label>
                    <input type="password" name='password' className="input" placeholder="Password" />
                    
                    <button className="btn btn-neutral mt-4">SignUp</button>
                </form>
            </div>
        </div>

    );
};

export default SignUp;