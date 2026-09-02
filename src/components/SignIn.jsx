import React, { use } from 'react';
import { Link, useNavigate } from 'react-router';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

const SignIn = () => {

    const { signInUser, googleSignIn } = use(AuthContext);
    const navigate = useNavigate();

    const handleSignIn = e => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        signInUser(email, password)
            .then(result => {
                const userInfo = {
                    email,
                    lastSignInTime: result.user?.metadata?.lastSignInTime
                }

                axios.patch(`${API_URL}/users`, userInfo)
                    .then(data => {
                        console.log(data.data)
                    })

                navigate('/');
            })
            .catch(error => {
                console.log(error);
            })
    }

    const handleGoogleSignIn = () => {
        googleSignIn()
            .then(result => {
                console.log(result.user);
                navigate('/');
            })
            .catch(error => {
                console.log(error);
            })
    }

    return (
        <div className='min-h-[80vh] flex items-center justify-center px-4 py-10'>
            <div className="card w-full max-w-sm bg-[#F5F4F1] shrink-0 shadow-2xl border border-[#4B2E2B]/10">
                <div className="card-body px-6 sm:px-8 py-8">

                    <h1 className="font-rancho text-4xl sm:text-5xl text-[#4B2E2B] text-center mb-1">
                        Welcome Back
                    </h1>
                    <p className="text-center text-sm text-gray-500 mb-4">
                        Sign in to continue to Espresso Emporium
                    </p>

                    <form onSubmit={handleSignIn} className="fieldset space-y-1">

                        <label className="label text-[#4B2E2B]">Email</label>
                        <input
                            type="email"
                            name='email'
                            required
                            className="input input-bordered w-full focus:border-[#4B2E2B]"
                            placeholder="Email"
                        />

                        <label className="label text-[#4B2E2B]">Password</label>
                        <input
                            type="password"
                            name='password'
                            required
                            className="input input-bordered w-full focus:border-[#4B2E2B]"
                            placeholder="Password"
                        />

                        <div className="text-right">
                            <a className="link link-hover text-xs text-gray-500">Forgot password?</a>
                        </div>

                        {/* new user prompt */}
                        <p className="text-sm text-gray-600 pt-1">
                            Are you new here?{' '}
                            <Link to="/signup" className="text-[#4B2E2B] font-semibold hover:underline">
                                Sign Up
                            </Link>
                        </p>

                        <button className="btn w-full mt-3 bg-[#4B2E2B] text-white border-none hover:bg-[#3a2320] font-rancho text-lg">
                            Sign In
                        </button>
                    </form>

                    <div className="divider text-xs text-gray-400 my-4">OR</div>

                    <button
                        onClick={handleGoogleSignIn}
                        className="btn w-full bg-white text-[#4B2E2B] border border-[#4B2E2B]/30 hover:bg-[#F0EEEA] gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5">
                            <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"/>
                            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16 18.9 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6 29.5 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
                            <path fill="#4CAF50" d="M24 44c5.4 0 10.3-1.8 14.1-5.1l-6.5-5.5C29.6 35.4 26.9 36.3 24 36.3c-5.3 0-9.7-3.4-11.3-8.1l-6.5 5C9.6 39.6 16.3 44 24 44z"/>
                            <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.2 5.7l6.5 5.5C41.4 36 44 30.4 44 24c0-1.3-.1-2.7-.4-3.5z"/>
                        </svg>
                        Continue with Google
                    </button>

                </div>
            </div>
        </div>
    );
};

export default SignIn;