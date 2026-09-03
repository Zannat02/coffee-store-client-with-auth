import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';
import { Eye, Pencil, Trash2, Users as UsersIcon, Phone, Mail } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL;

const Users = () => {
    const initialUser = useLoaderData();
    const [users, setUsers] = useState(initialUser);

    const handleDelete = (id) => {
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

                fetch(`${API_URL}/users/${id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            const remainingUsers = users.filter(user => user._id !== id)
                            setUsers(remainingUsers);

                            // TODO delete user from firebase
                            Swal.fire({
                                title: "Deleted!",
                                text: "User  has been deleted.",
                                icon: "success"
                            });
                        }
                    })

            }
        });
    }

    const ActionButtons = () => (
        <>
            <button className="btn btn-square btn-xs sm:btn-sm border-none" style={{ backgroundColor: '#E3B577' }}>
                <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#4B2E2B]" />
            </button>
            <button className="btn btn-square btn-xs sm:btn-sm border-none" style={{ backgroundColor: '#3C393B' }}>
                <Pencil className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
            </button>
        </>
    );

    return (
        <div className="w-full bg-[#F5F4F1]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-16">

             
                <div className="text-center space-y-2 mb-8 md:mb-10">
                    <p className="text-sm sm:text-base font-semibold tracking-widest text-[#4B2E2B]/80">
                        --- Our Community ---
                    </p>
                    <h1 className="font-rancho text-4xl sm:text-5xl md:text-6xl text-[#4B2E2B]">
                        Coffee Lovers Club
                    </h1>
                    <p className="text-[#4B2E2B]/80 text-sm sm:text-base max-w-lg mx-auto">
                        Meet the amazing people who are part of our Espresso Emporium family.
                    </p>
                </div>

              
                <div className="flex justify-center mb-10">
                    <div
                        className="flex items-center gap-4 px-6 sm:px-8 py-4 sm:py-5 rounded-lg shadow-md"
                        style={{ backgroundColor: '#4B2E2B' }}
                    >
                        <div className="btn btn-circle border-none" style={{ backgroundColor: '#E3B577' }}>
                            <UsersIcon className="w-5 h-5 text-[#4B2E2B]" />
                        </div>
                        <div>
                            <p className="text-white/70 text-xs sm:text-sm">Total Members</p>
                            <p className="font-rancho text-2xl sm:text-3xl text-white">{users.length}</p>
                        </div>
                    </div>
                </div>

               
                <div className="hidden lg:block overflow-x-auto rounded-lg shadow-md bg-white">
                    <table className="table">
                        <thead>
                            <tr className="text-[#4B2E2B] text-sm">
                                <th>No</th>
                                <th>Name</th>
                                <th>Phone Number</th>
                                <th>Email</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                users.map((user, index) => (
                                    <tr key={user._id}>
                                        <th className="text-[#4B2E2B]">{index + 1}</th>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="avatar">
                                                    <div className="mask mask-squircle h-12 w-12">
                                                        <img src={user.photo} alt={user.name || 'user'} />
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="font-bold text-[#4B2E2B]">{user.name}</div>
                                                    <div className="text-sm opacity-50">{user.address}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-[#4B2E2B] text-sm">{user.phone}</td>
                                        <td className="text-[#4B2E2B] text-sm">{user.email}</td>
                                        <th>
                                            <div className="flex items-center justify-center gap-2">
                                                <ActionButtons />
                                                <button
                                                    onClick={() => handleDelete(user._id)}
                                                    className="btn btn-square btn-sm border-none btn-error"
                                                >
                                                    <Trash2 className="w-4 h-4 text-white" />
                                                </button>
                                            </div>
                                        </th>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>

                {/* MOBILE/TABLET: card view, below lg */}
                <div className="lg:hidden space-y-4">
                    {
                        users.map((user, index) => (
                            <div key={user._id} className="bg-white rounded-lg shadow-md p-4 sm:p-5">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <div className="avatar">
                                            <div className="mask mask-squircle h-12 w-12 sm:h-14 sm:w-14">
                                                <img src={user.photo} alt={user.name || 'user'} />
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-xs text-[#4B2E2B]/50">#{index + 1}</p>
                                            <p className="font-bold text-[#4B2E2B] text-base sm:text-lg">{user.name}</p>
                                            <p className="text-xs sm:text-sm text-[#4B2E2B]/60">{user.address}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-3 space-y-1.5 border-t border-[#4B2E2B]/10 pt-3">
                                    <p className="flex items-center gap-2 text-sm text-[#4B2E2B]">
                                        <Phone className="w-3.5 h-3.5 shrink-0" />
                                        {user.phone}
                                    </p>
                                    <p className="flex items-center gap-2 text-sm text-[#4B2E2B]">
                                        <Mail className="w-3.5 h-3.5 shrink-0" />
                                        {user.email}
                                    </p>
                                </div>

                                <div className="flex items-center justify-end gap-2 mt-4">
                                    <ActionButtons />
                                    <button
                                        onClick={() => handleDelete(user._id)}
                                        className="btn btn-square btn-xs sm:btn-sm border-none btn-error"
                                    >
                                        <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                                    </button>
                                </div>
                            </div>
                        ))
                    }
                </div>

            </div>
        </div>
    );
};

export default Users;