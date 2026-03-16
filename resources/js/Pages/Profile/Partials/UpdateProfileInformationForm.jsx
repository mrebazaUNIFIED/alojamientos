import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Link, useForm, usePage } from '@inertiajs/react';
import { Transition } from '@headlessui/react';

export default function UpdateProfileInformation({ mustVerifyEmail, status, className = '' }) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        document_number: user.document_number || '',
        gender: user.gender || '',
    });

    const submit = (e) => {
        e.preventDefault();

        patch(route('profile.update'));
    };

    return (
        <section className={className}>
            <header className="mb-6">
                <p className="text-sm text-brand-body/60 font-medium">
                    Actualiza la información detallada de tu cuenta para una mejor experiencia.
                </p>
            </header>

            <form onSubmit={submit} className="space-y-6 max-w-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Nombre */}
                    <div className="col-span-1 md:col-span-2">
                        <InputLabel htmlFor="name" value="Nombre Completo" className="text-brand-navy font-bold mb-1.5" />
                        <TextInput
                            id="name"
                            className="mt-1 block w-full rounded-xl border-brand-border focus:border-brand-orange focus:ring-brand-orange"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            required
                            autoComplete="name"
                        />
                        <InputError className="mt-2" message={errors.name} />
                    </div>

                    {/* Email */}
                    <div className="col-span-1 md:col-span-2">
                        <InputLabel htmlFor="email" value="Correo Electrónico" className="text-brand-navy font-bold mb-1.5" />
                        <TextInput
                            id="email"
                            type="email"
                            className="mt-1 block w-full rounded-xl border-brand-border focus:border-brand-orange focus:ring-brand-orange"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            required
                            autoComplete="username"
                        />
                        <InputError className="mt-2" message={errors.email} />
                    </div>

                    {/* DNI */}
                    <div>
                        <InputLabel htmlFor="document_number" value="DNI / Documento" className="text-brand-navy font-bold mb-1.5" />
                        <TextInput
                            id="document_number"
                            className="mt-1 block w-full rounded-xl border-brand-border focus:border-brand-orange focus:ring-brand-orange"
                            value={data.document_number}
                            onChange={(e) => setData('document_number', e.target.value)}
                            placeholder="Número de documento"
                        />
                        <InputError className="mt-2" message={errors.document_number} />
                    </div>

                    {/* Teléfono */}
                    <div>
                        <InputLabel htmlFor="phone" value="Teléfono / WhatsApp" className="text-brand-navy font-bold mb-1.5" />
                        <TextInput
                            id="phone"
                            className="mt-1 block w-full rounded-xl border-brand-border focus:border-brand-orange focus:ring-brand-orange"
                            value={data.phone}
                            onChange={(e) => setData('phone', e.target.value)}
                            placeholder="+51 ..."
                        />
                        <InputError className="mt-2" message={errors.phone} />
                    </div>

                    {/* Género */}
                    <div className="col-span-1 md:col-span-2">
                        <InputLabel htmlFor="gender" value="Género" className="text-brand-navy font-bold mb-1.5" />
                        <select
                            id="gender"
                            className="mt-1 block w-full rounded-xl border-brand-border focus:border-brand-orange focus:ring-brand-orange bg-white py-2 px-3 text-brand-body"
                            value={data.gender}
                            onChange={(e) => setData('gender', e.target.value)}
                        >
                            <option value="">Selecciona una opción</option>
                            <option value="male">Masculino</option>
                            <option value="female">Femenino</option>
                            <option value="other">Otro</option>
                            <option value="prefer_not">Prefiero no decir</option>
                        </select>
                        <InputError className="mt-2" message={errors.gender} />
                    </div>
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100">
                        <p className="text-sm text-brand-navy font-medium">
                            Tu dirección de correo electrónico no está verificada.
                            <Link
                                href={route('verification.send')}
                                method="post"
                                as="button"
                                className="ml-2 underline text-brand-orange hover:text-orange-600 font-bold"
                            >
                                Haz clic aquí para reenviar el correo de verificación.
                            </Link>
                        </p>

                        {status === 'verification-link-sent' && (
                            <div className="mt-2 text-sm text-green-600 font-bold">
                                Se ha enviado un nuevo enlace de verificación a tu correo electrónico.
                            </div>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-4 pt-4">
                    <button 
                        disabled={processing}
                        className="bg-brand-orange text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-brand-orange/20 disabled:opacity-50"
                    >
                        Guardar Cambios
                    </button>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-sm text-green-600 font-bold flex items-center gap-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                            </svg>
                            ¡Guardado con éxito!
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
