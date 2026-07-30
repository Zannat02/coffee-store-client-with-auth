import React, { use } from 'react';
import { AuthContext } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

const SignIn = () => {

    const {signInUser} = use(AuthContext);

   const handleSignIn = e =>{
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    console.log(email,password)

    // firebase sign in send

    signInUser(email,password)
    .then(result =>{
        console.log(result.user)
        const userInfo ={
            email,
            lastSignInTime: result.user?.metadata?.lastSignInTime

        }
        //update last sign in to the database
        fetch(`${API_URL}/users`,{
            method: 'PATCH',
            headers:{
                'content-type': 'application/json'
            },
            body:JSON.stringify(userInfo)
        })
        .then(res => res.json())
        .then(data =>{
            console.log('after update patch' , data)
        })
    })
    .catch(error =>{
        console.log(error);
    })
   }




    return (
         <div className="card bg-base-100  max-w-sm  mt-10 mx-auto shrink-0 shadow-2xl">
            <h1 className="text-5xl font-bold p-3">Sign In now!</h1>
            <div className="card-body">
                <form onSubmit={handleSignIn} className="fieldset">
                    
                    <label className="label">Email</label>
                    <input type="email" name='email' className="input" placeholder="Email" />
                    <label className="label">Password</label>
                    <input type="password" name='password' className="input" placeholder="Password" />
                    <div><a className="link link-hover">Forgot password?</a></div>
                    <button className="btn btn-neutral mt-4">SignIn</button>
                </form>
            </div>
        </div>
    );
};

export default SignIn;