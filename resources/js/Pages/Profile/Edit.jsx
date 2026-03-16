import Layout from '@/Pages/Layout';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { Head, Link } from '@inertiajs/react';
import { FiUser, FiArrowLeft } from 'react-icons/fi';

export default function Edit({ auth, mustVerifyEmail, status }) {
    return (
        <Layout>
            <Head title="Mi Perfil" />

            <div className="max-w-4xl mx-auto px-4 py-12">
                {/* Header Section */}
                <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div>
                        <Link 
                            href="/"
                            className="inline-flex items-center gap-2 text-sm font-bold text-brand-body/60 hover:text-brand-orange transition-colors mb-4 group"
                        >
                            <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                            Volver al inicio
                        </Link>
                        <h1 className="text-4xl font-black text-brand-navy mb-2">Mi Perfil</h1>
                        <p className="text-brand-body/60 font-medium">Gestiona tu información personal y seguridad de la cuenta.</p>
                    </div>
                </div>

                <div className="space-y-8">
                    {/* Perfil Info */}
                    <div className="bg-white rounded-[32px] shadow-xl shadow-brand-navy/5 border border-brand-border p-8 sm:p-10">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 rounded-xl bg-brand-surface flex items-center justify-center text-brand-orange">
                                <FiUser className="w-5 h-5" />
                            </div>
                            <h2 className="text-xl font-bold text-brand-navy">Información de Perfil</h2>
                        </div>
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                        />
                    </div>

                    {/* Seguridad / Contraseña */}
                    <div className="bg-white rounded-[32px] shadow-xl shadow-brand-navy/5 border border-brand-border p-8 sm:p-10">
                        <UpdatePasswordForm />
                    </div>

                    {/* Desactivar Cuenta */}
                    <div className="bg-brand-surface rounded-[32px] border border-brand-border p-8 sm:p-10">
                        <DeleteUserForm />
                    </div>
                </div>
            </div>
        </Layout>
    );
}
