import React, { useState, Fragment } from "react";
import { Link, useForm } from "@inertiajs/react";
import { Menu, Transition } from "@headlessui/react";
import { FiUser, FiLogOut, FiBriefcase, FiChevronDown, FiSettings } from "react-icons/fi";

export const UserMenu = ({ user }) => {
    const { post } = useForm();

    const handleLogout = (e) => {
        e.preventDefault();
        post(route("logout"));
    };

    return (
        <Menu as="div" className="relative inline-block text-left">
            <div>
                <Menu.Button className="flex items-center gap-2 group focus:outline-none">
                    <div className="flex items-center gap-3 pl-1 pr-2 py-1 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all duration-300">
                        {user.avatar ? (
                            <img
                                src={user.avatar}
                                alt={user.name}
                                className="w-8 h-8 rounded-full object-cover border-2 border-brand-cyan/30"
                            />
                        ) : (
                            <div className="w-8 h-8 rounded-full bg-brand-cyan/20 flex items-center justify-center border-2 border-brand-cyan/30">
                                <FiUser className="text-brand-cyan w-4 h-4" />
                            </div>
                        )}
                        <div className="hidden lg:flex flex-col items-start pr-1">
                            <span className="text-white text-xs font-bold truncate max-w-[100px]">
                                {user.name}
                            </span>
                            <span className="text-[10px] text-brand-cyan/70 font-medium uppercase tracking-tighter">
                                {user.role === 'guest' ? 'Huésped' : (user.role === 'host' ? 'Anfitrión' : 'Admin')}
                            </span>
                        </div>
                        <FiChevronDown className="text-white/40 group-hover:text-white transition-colors w-4 h-4" />
                    </div>
                </Menu.Button>
            </div>

            <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
            >
                <Menu.Items className="absolute right-0 mt-3 w-56 origin-top-right divide-y divide-gray-100 rounded-2xl bg-white shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none z-[100]">
                    <div className="px-1 py-1 ">
                        <Menu.Item>
                            {({ active }) => (
                                <Link
                                    href={route("guest.reservations")}
                                    className={`${
                                        active ? "bg-brand-surface text-brand-navy" : "text-gray-700"
                                    } group flex w-full items-center rounded-xl p-3 text-sm font-semibold transition-colors`}
                                >
                                    <FiBriefcase className="mr-3 h-4 w-4 text-brand-orange" />
                                    Mis Reservas
                                </Link>
                            )}
                        </Menu.Item>
                        <Menu.Item>
                            {({ active }) => (
                                <Link
                                    href={route("profile.edit")}
                                    className={`${
                                        active ? "bg-brand-surface text-brand-navy" : "text-gray-700"
                                    } group flex w-full items-center rounded-xl p-3 text-sm font-semibold transition-colors`}
                                >
                                    <FiSettings className="mr-3 h-4 w-4 text-brand-orange" />
                                    Mi Perfil
                                </Link>
                            )}
                        </Menu.Item>
                    </div>
                    <div className="px-1 py-1">
                        <Menu.Item>
                            {({ active }) => (
                                <button
                                    onClick={handleLogout}
                                    className={`${
                                        active ? "bg-red-50 text-red-600" : "text-gray-700"
                                    } group flex w-full items-center rounded-xl p-3 text-sm font-semibold transition-colors`}
                                >
                                    <FiLogOut className="mr-3 h-4 w-4 text-red-400" />
                                    Cerrar Sesión
                                </button>
                            )}
                        </Menu.Item>
                    </div>
                </Menu.Items>
            </Transition>
        </Menu>
    );
};
