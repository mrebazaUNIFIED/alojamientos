import { useState, useRef, useEffect } from "react";
import { Link, router, usePage } from "@inertiajs/react";
import {
    Menu,
    Search,
    Bell,
    Plus,
    ChevronDown,
    X,
    Check,
    Settings,
    LogOut,
    User,
    Dot,
    PanelLeftClose,
    PanelLeft,
    CalendarDays,
    Users,
    TrendingUp,
    Building2,
    Star,
    Wallet,
} from "lucide-react";

function useOutsideClick(ref, handler) {
    useEffect(() => {
        const listener = (e) => {
            if (!ref.current || ref.current.contains(e.target)) return;
            handler();
        };
        document.addEventListener("mousedown", listener);
        return () => document.removeEventListener("mousedown", listener);
    }, [ref, handler]);
}

const ICON_MAP = {
    reservation:  { Icon: CalendarDays, color: "text-amber-500 bg-amber-500/10" },
    review:       { Icon: Star,         color: "text-yellow-400 bg-yellow-400/10" },
    user:         { Icon: Users,        color: "text-blue-400 bg-blue-400/10" },
    balance:      { Icon: Wallet,       color: "text-green-400 bg-green-400/10" },
    property:     { Icon: Building2,    color: "text-orange-400 bg-orange-400/10" },
    report:       { Icon: TrendingUp,   color: "text-purple-400 bg-purple-400/10" },
    default:      { Icon: Bell,         color: "text-gray-400 bg-gray-400/10" },
};

// ─── Dropdown Notificaciones ──────────────────────────────────────────────────
function NotificationsDropdown({ items, unreadCount }) {
    const markAll = () => {
        router.post("/notifications/mark-all-read", {}, { preserveScroll: true });
    };

    const markOne = (id) => {
        router.post(`/notifications/${id}/mark-read`, {}, { preserveScroll: true });
    };

    return (
        <div
            className="absolute right-0 top-full mt-2 w-80 bg-[#1B365D] rounded-xl
            shadow-2xl border border-white/10 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200"
        >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/5 bg-white/5">
                <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">
                        Notificaciones
                    </span>
                    {unreadCount > 0 && (
                        <span className="text-[10px] bg-[#F16E22] text-white rounded-full px-1.5 py-0.5 font-black">
                            {unreadCount}
                        </span>
                    )}
                </div>
                {unreadCount > 0 && (
                    <button
                        onClick={markAll}
                        className="text-[11px] text-[#89CFF0] hover:text-white font-semibold flex items-center gap-1 transition-colors"
                    >
                        <Check className="w-3.5 h-3.5" /> Marcar todas
                    </button>
                )}
            </div>

            {/* Listado */}
            <div className="max-h-80 overflow-y-auto divide-y divide-white/5">
                {items.length > 0 ? (
                    items.map((n) => {
                        const style = ICON_MAP[n.type] || ICON_MAP.default;
                        const IconComponent = style.Icon;
                        return (
                            <button
                                key={n.id}
                                onClick={() => !n.is_read && markOne(n.id)}
                                className={`w-full flex items-start gap-3 px-4 py-4 hover:bg-[#4A90E2]/10 transition-all text-left group 
                                    ${n.is_read ? "opacity-50" : "bg-white/[0.02]"}`}
                            >
                                <div
                                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border border-white/10 ${style.color}`}
                                >
                                    <IconComponent className="w-4.5 h-4.5" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p
                                        className={`text-[13px] leading-tight ${n.is_read ? "text-white/70" : "text-white font-semibold"}`}
                                    >
                                        {n.title}
                                    </p>
                                    <p className="text-xs text-white/50 truncate mt-0.5">
                                        {n.body}
                                    </p>
                                    <p className="text-[10px] text-[#89CFF0]/60 mt-1 uppercase tracking-tighter font-medium">
                                        {n.time}
                                    </p>
                                </div>
                                {!n.is_read && (
                                    <span className="w-2 h-2 rounded-full bg-[#F16E22] mt-2 shrink-0 shadow-[0_0_8px_#F16E22]" />
                                )}
                            </button>
                        );
                    })
                ) : (
                    <div className="px-4 py-10 text-center">
                        <p className="text-sm text-white/30">
                            No hay notificaciones nuevas
                        </p>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-white/5 text-center bg-white/5">
                <Link
                    href="/notifications"
                    className="text-xs text-[#F16E22] hover:text-[#f38646] transition-colors font-bold tracking-wide uppercase"
                >
                    Ver todas las actividades →
                </Link>
            </div>
        </div>
    );
}
// ─── Dropdown Perfil ──────────────────────────────────────────────────────────
function ProfileDropdown({ user, role }) {
    const isAdmin = role === "admin";
    const handleLogout = () => router.post(route("logout"));

    const roleLabel =
        { admin: "Administrador", host: "Anfitrión", guest: "Huésped" }[role] ??
        role;

    return (
        <div
            className="absolute right-0 top-full mt-2 w-56 bg-[#1B365D] rounded-xl
            shadow-2xl border border-white/10 overflow-hidden z-50 animate-in fade-in zoom-in duration-200"
        >
            {/* Info usuario - Fondo ligeramente más claro para contraste */}
            <div className="px-4 py-4 border-b border-white/5 bg-white/5">
                <p className="text-sm font-bold text-white truncate">
                    {user?.name ?? "Usuario"}
                </p>
                <p className="text-[11px] text-[#89CFF0] truncate opacity-80">
                    {user?.email}
                </p>

                {/* Badge de Rol en Naranja */}
                <span
                    className="inline-block mt-2 text-[10px] font-bold px-2 py-0.5 rounded-md
                    bg-[#F16E22]/20 text-[#F16E22] border border-[#F16E22]/30 uppercase tracking-wider"
                >
                    {roleLabel}
                </span>
            </div>

            {/* Links de Navegación */}
            <div className="py-1.5">
                <Link
                    href={isAdmin ? "/admin/settings/general" : "/host/profile"}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/70
                        hover:text-white hover:bg-[#4A90E2]/20 transition-all group"
                >
                    <User className="w-4 h-4 shrink-0 text-[#89CFF0] group-hover:scale-110 transition-transform" />
                    Mi perfil
                </Link>

                <Link
                    href={
                        isAdmin
                            ? "/admin/settings/general"
                            : "/host/profile/notifications"
                    }
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/70
                        hover:text-white hover:bg-[#4A90E2]/20 transition-all group"
                >
                    <Settings className="w-4 h-4 shrink-0 text-[#89CFF0] group-hover:rotate-45 transition-transform" />
                    Configuración
                </Link>

                <div className="my-1.5 border-t border-white/5" />

                {/* Botón de Cerrar Sesión con Rojo suave para peligro */}
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400/90
                        hover:text-red-400 hover:bg-red-400/10 transition-colors font-medium"
                >
                    <LogOut className="w-4 h-4 shrink-0" />
                    Cerrar sesión
                </button>
            </div>
        </div>
    );
}

// ─── Header principal ─────────────────────────────────────────────────────────
const Header = ({ onMenuToggle, onToggleCollapse, sidebarCollapsed }) => {
    const { auth } = usePage().props;
    const user = auth?.user;
    const role = user?.role ?? "admin";
    const isAdmin = role === "admin";

    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [notifOpen, setNotifOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const notifRef = useRef(null);
    const profileRef = useRef(null);

    useOutsideClick(notifRef, () => setNotifOpen(false));
    useOutsideClick(profileRef, () => setProfileOpen(false));

    const { items: notifList, unreadCount } = usePage().props.globalNotifications || { items: [], unreadCount: 0 };

    const initials = user?.name
        ? user.name
              .split(" ")
              .map((n) => n[0])
              .slice(0, 2)
              .join("")
              .toUpperCase()
        : isAdmin
          ? "A"
          : "H";

    const firstName = user?.name?.split(" ")[0] ?? "Usuario";

    return (
        <header className="bg-white border-b border-slate-200 px-4 md:px-6 py-3 shrink-0 z-30">
            <div className="flex items-center gap-3">
                {/* Botones de control con hover en Azul Claro */}
                <button
                    onClick={onToggleCollapse}
                    className="hidden lg:flex p-2 rounded-lg text-slate-400 hover:text-[#4A90E2] hover:bg-[#4A90E2]/5 transition-colors"
                >
                    {sidebarCollapsed ? (
                        <PanelLeft className="w-5 h-5" />
                    ) : (
                        <PanelLeftClose className="w-5 h-5" />
                    )}
                </button>

                {/* Título dinámico */}
                <div className="hidden md:block">
                    <h2 className="text-[15px] font-bold text-[#1B365D] leading-tight">
                        Dashboard
                    </h2>
                    <p className="text-[11px] text-slate-500">
                        Bienvenido, {firstName} 👋
                    </p>
                </div>

                <div className="flex-1" />

                <div className="flex items-center gap-1.5">
                    {/* Notificaciones con Badge Naranja */}
                    <div ref={notifRef} className="relative">
                        <button
                            onClick={() => setNotifOpen(!notifOpen)}
                            className="p-2 rounded-lg text-slate-400 hover:text-[#F16E22] hover:bg-[#F16E22]/5 transition-colors"
                        >
                            <Bell className="w-5 h-5" />
                            {unreadCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#F16E22] text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                                    {unreadCount}
                                </span>
                            )}
                        </button>
                        {notifOpen && <NotificationsDropdown items={notifList} unreadCount={unreadCount} />}
                    </div>

                    <div className="w-px h-6 bg-slate-200 mx-2" />

                    {/* Perfil con borde Naranja sutil */}
                    <div ref={profileRef} className="relative">
                        <button
                            onClick={() => setProfileOpen(!profileOpen)}
                            className="flex items-center gap-3 p-1 rounded-full hover:bg-slate-50 transition-all"
                        >
                            <div className="w-8 h-8 rounded-full bg-[#89CFF0]/20 border border-[#89CFF0]/40 flex items-center justify-center text-[#4A90E2] text-xs font-bold">
                                {initials}
                            </div>
                            <div className="hidden lg:block text-left mr-1">
                                <p className="text-sm font-bold text-[#1B365D] leading-none">
                                    {firstName}
                                </p>
                                <p className="text-[10px] text-[#F16E22] font-medium uppercase mt-0.5">
                                    {role}
                                </p>
                            </div>
                        </button>
                        {profileOpen && (
                            <ProfileDropdown user={user} role={role} />
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
