import React, { useState } from "react";
import {
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Link, usePage } from "@inertiajs/react";
import { UserMenu } from "./UserMenu";

export const Nav = () => {
    const { auth } = usePage().props;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    return (
        // Usamos brand-primary (#1B365D) para el fondo
        <nav className="bg-brand-navy shadow-lg border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <a
                        href="/"
                        className="flex items-center flex-shrink-0 transition-transform hover:scale-105"
                    >
                        <img
                            src="/assets/logo/logo-empresa.webp"
                            alt="Kova-Go Logo"
                            className="h-14 sm:h-16 md:h-20 lg:h-24 w-auto"
                        />
                    </a>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-4">
                        {/* Selector de Moneda con acento en Azul Claro */}
                        <div className="flex items-center space-x-2 text-white px-3 py-2 rounded-full bg-white/5 border border-white/10">
                            <svg
                                className="w-5 h-5"
                                viewBox="0 0 36 36"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path fill="#D91023" d="M4 5h9v26H4z" />
                                <path fill="#EEE" d="M13 5h10v26H13z" />
                                <path fill="#D91023" d="M23 5h9v26h-9z" />
                            </svg>
                            <span className="font-medium text-sm">PEN</span>
                        </div>



                        {auth?.user ? (
                            <UserMenu user={auth.user} />
                        ) : (
                            <Link
                                href={route("login")}
                                className="bg-brand-secondary border border-white/40 text-white px-5 py-2 rounded-md font-bold hover:bg-orange-600 shadow-md transition-all duration-300"
                            >
                                Inicia sesión
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <IconButton
                            onClick={toggleMobileMenu}
                            sx={{ color: "white" }}
                        >
                            <MenuIcon fontSize="large" />
                        </IconButton>
                    </div>
                </div>
            </div>

            {/* Mobile Drawer Menu */}
            <Drawer
                anchor="right"
                open={mobileMenuOpen}
                onClose={toggleMobileMenu}
                PaperProps={{
                    sx: {
                        width: "280px",
                        // Usamos el azul primario para el fondo del drawer
                        backgroundColor: "#1B365D",
                    },
                }}
            >
                <div className="flex flex-col h-full">
                    {/* Header del drawer */}
                    <div className="flex justify-between items-center p-5 border-b border-white/10 bg-black/10">
                        <span className="text-white font-bold text-xl tracking-wide">
                            KOVA
                            <span className="text-brand-secondary">-GO</span>
                        </span>
                        <IconButton
                            onClick={toggleMobileMenu}
                            sx={{ color: "white" }}
                        >
                            <CloseIcon />
                        </IconButton>
                    </div>

                    {/* Menu Items */}
                    <List className="flex-1 px-2 pt-4">
                        <ListItem disablePadding className="mb-2">
                            <ListItemButton className="rounded-lg bg-white/5">
                                <div className="flex items-center space-x-4 w-full">
                                    <svg
                                        className="w-6 h-6"
                                        viewBox="0 0 36 36"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path fill="#D91023" d="M4 5h9v26H4z" />
                                        <path fill="#EEE" d="M13 5h10v26H13z" />
                                        <path
                                            fill="#D91023"
                                            d="M23 5h9v26h-9z"
                                        />
                                    </svg>
                                    <span className="text-white font-medium">
                                        Soles Peruanos (PEN)
                                    </span>
                                </div>
                            </ListItemButton>
                        </ListItem>

                        <Divider
                            sx={{
                                my: 2,
                                backgroundColor: "rgba(255,255,255,0.1)",
                            }}
                        />



                        {auth?.user ? (
                            <>
                                <ListItem disablePadding className="mb-2">
                                    <Link href={route("guest.reservations")} className="w-full" onClick={toggleMobileMenu}>
                                        <ListItemButton className="rounded-lg hover:bg-white/10">
                                            <ListItemText
                                                primary="Mis Reservas"
                                                sx={{ "& .MuiListItemText-primary": { color: "white", fontWeight: 500 } }}
                                            />
                                        </ListItemButton>
                                    </Link>
                                </ListItem>
                                <ListItem disablePadding>
                                    <button
                                        onClick={() => { toggleMobileMenu(); router.post(route('logout')); }}
                                        className="w-full flex items-center p-3 rounded-lg bg-red-500/10 text-red-400 font-bold justify-center"
                                    >
                                        Cerrar Sesión
                                    </button>
                                </ListItem>
                            </>
                        ) : (
                            <ListItem disablePadding>
                                <Link
                                    href={route("login")}
                                    className="w-full"
                                    onClick={toggleMobileMenu}
                                >
                                    <ListItemButton className="rounded-lg bg-brand-secondary hover:bg-orange-600 transition-colors w-full">
                                        <ListItemText
                                            primary="Inicia sesión"
                                            sx={{
                                                "& .MuiListItemText-primary": {
                                                    color: "white",
                                                    fontWeight: 700,
                                                    textAlign: "center",
                                                },
                                            }}
                                        />
                                    </ListItemButton>
                                </Link>
                            </ListItem>
                        )}
                    </List>

                    {/* Footer del drawer */}
                    <div className="p-6 border-t border-white/10 bg-black/20">
                        <p className="text-white/40 text-xs text-center uppercase tracking-widest font-medium">
                            © 2026 KOVA-GO
                        </p>
                    </div>
                </div>
            </Drawer>
        </nav>
    );
};
