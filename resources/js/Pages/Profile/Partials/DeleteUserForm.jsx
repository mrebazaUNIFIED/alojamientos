import { useState } from 'react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import Modal from '@/Components/Modal';
import TextInput from '@/Components/TextInput';
import { useForm } from '@inertiajs/react';

export default function DeleteUserForm({ className = '' }) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
    } = useForm();

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    const deactivateAccount = (e) => {
        e.preventDefault();

        destroy(route('profile.destroy'), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);
        reset();
    };

    return (
        <section className={`space-y-6 ${className}`}>
            <header className="mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                    </svg>
                </div>
                <div>
                    <h2 className="text-xl font-bold text-brand-navy leading-none mb-2">Desactivar Cuenta</h2>
                    <p className="text-sm text-brand-body/60 font-medium">
                        Al desactivar tu cuenta, se cerrará tu sesión y no podrás acceder hasta que sea reactivada.
                    </p>
                </div>
            </header>

            <button 
                onClick={confirmUserDeletion}
                className="bg-brand-surface text-red-600 px-6 py-2.5 rounded-xl font-bold hover:bg-red-50 transition-all border border-red-100"
            >
                Desactivar mi cuenta
            </button>

            <Modal show={confirmingUserDeletion} onClose={closeModal}>
                <form onSubmit={deactivateAccount} className="p-8">
                    <div className="mb-6 text-center">
                        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-black text-brand-navy mb-2">
                            ¿Estás seguro de desactivar tu cuenta?
                        </h2>
                        <p className="text-brand-body/60 font-medium">
                            Se cerrará tu sesión inmediatamente. Podrás volver a activarla contactando con soporte.
                        </p>
                    </div>

                    <div className="mt-10 flex flex-col-reverse sm:flex-row justify-center gap-3">
                        <button 
                            type="button"
                            onClick={closeModal}
                            className="px-8 py-3 rounded-2xl font-bold text-brand-navy hover:bg-brand-surface transition-all"
                        >
                            Cancelar
                        </button>

                        <button 
                            className="bg-red-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-500/20 disabled:opacity-50"
                            disabled={processing}
                        >
                            Confirmar Desactivación
                        </button>
                    </div>
                </form>
            </Modal>
        </section>
    );
}
