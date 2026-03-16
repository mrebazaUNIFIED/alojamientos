import { useState } from "react";
import { Link, router, usePage } from "@inertiajs/react";
import {
    ChevronDown,
    X,
    LayoutDashboard,
    LogOut,
    Building2,
    CalendarDays,
    Users,
    UserCog,
    BarChart3,
    PieChart,
    Settings,
    Star,
    CreditCard,
    Shield,
    Wallet,
    Bell,
    Sliders,
    BadgeCheck,
    AlertTriangle,
    UserX,
    DollarSign,
    ClipboardList,
    RefreshCw,
    Receipt,
    Clock,
    CheckCircle,
    XCircle,
    History,
    Home,
    PlusSquare,
    PowerOff,
    MessageSquare,
    User,
    LineChart,
    BedDouble,
    FileCheck,
} from "lucide-react";
import { AiOutlineOrderedList } from "react-icons/ai";
import { FaHotel } from "react-icons/fa";

// ─── MENÚ ADMIN ───────────────────────────────────────────────────────────────
const ADMIN_NAV = [
    { label: "Dashboard", icon: LayoutDashboard, href: "/admin/dashboard" },

    {
        label: "Anfitriones",
        icon: UserCog,
        children: [
            {
                label: "Lista de anfitriones",
                icon: UserCog,
                href: "/admin/hosts/list",
            },

            {
                label: "Gestión de saldo",
                icon: Wallet,
                href: "/admin/hosts/recharges",
            },
        ],
    },

    {
        label: "Finanzas",
        icon: DollarSign,
        children: [
            {
                label: "Movimientos",
                icon: Receipt,
                href: "/admin/finance/movements",
            },

            {
                label: "Comisiones",
                icon: PieChart,
                href: "/admin/finance/commissions",
            },
            {
                label: "Reportes",
                icon: BarChart3,
                href: "/admin/finance/reports",
            },
        ],
    },
];

const ADMIN_SYSTEM = [
    {
        label: "Configuración",
        icon: Settings,
        children: [
            {
                label: "General",
                icon: Sliders,
                href: "/admin/settings/general",
            },
            {
                label: "Comisiones",
                icon: DollarSign,
                href: "/admin/settings/commissions",
            },
        ],
    },
];

// ─── MENÚ ANFITRIÓN ───────────────────────────────────────────────────────────
const HOST_NAV = [
    { label: "Mi Dashboard", icon: LayoutDashboard, href: "/host/dashboard" },
    {
        label: "Mis Habitaciones",
        icon: Home,
        children: [
            { label: "Ver todas", icon: BedDouble, href: "/host/rooms" },
            {
                label: "Agregar nueva",
                icon: PlusSquare,
                href: "/host/rooms/new",
            },
            {
                label: "Categorias",
                icon: AiOutlineOrderedList,
                href: "/host/rooms/categories",
            },
        ],
    },
    {
        label: "Reservas",
        icon: CalendarDays,
        children: [
            {
                label: "Próximas",
                icon: Clock,
                href: "/host/reservations/upcoming",
            },
            {
                label: "Activas",
                icon: CheckCircle,
                href: "/host/reservations/active",
            },
            {
                label: "Historial",
                icon: History,
                href: "/host/reservations/history",
            },
            {
                label: "Cancelaciones",
                icon: XCircle,
                href: "/host/reservations/cancelled",
            },
        ],
    },
    {
        label: "Mi Saldo",
        icon: Wallet,
        children: [
            { label: "Saldo actual", icon: CreditCard, href: "/host/balance" },
            {
                label: "Historial descuentos",
                icon: Receipt,
                href: "/host/balance/history",
            },
        ],
    },
    {
        label: "Reseñas",
        icon: Star,
        children: [
            { label: "Reseñas recibidas", icon: Star, href: "/host/reviews" },
        ],
    },
    {
        label: "Reportes",
        icon: BarChart3,
        children: [
            {
                label: "Ocupación",
                icon: PieChart,
                href: "/host/reports/occupancy",
            },
            {
                label: "Rendimiento x propiedad",
                icon: LineChart,
                href: "/host/reports/performance",
            },
        ],
    },
];

const HOST_SYSTEM = [
    {
        label: "Mi Perfil",
        icon: User,
        children: [
            {
                label: "Datos personales",
                icon: User,
                href: "/host/profile",
            },
            {
                label: "Mis propiedades",
                icon: FaHotel,
                href: "/host/properties",
            },
        ],
    },
];

// ─── Sub-item ─────────────────────────────────────────────────────────────────
function SubItem({ item }) {
    const { url } = usePage();
    const isActive = url === item.href;

    return (
        <Link
            href={item.href}
            className={`relative flex items-center gap-3 pl-10 pr-4 py-2 text-[13px] transition-all duration-200 group
                ${
                    isActive
                        ? "text-[#F16E22] font-semibold bg-[#F16E22]/5"
                        : "text-white/50 hover:text-white hover:bg-white/[0.03]"
                }`}
        >
            {/* Indicador visual lateral para el item activo */}
            {isActive && (
                <div className="absolute left-4 w-1 h-1 rounded-full bg-[#F16E22] shadow-[0_0_8px_#F16E22]" />
            )}

            {/* Icono con cambio de escala al hacer hover */}
            <item.icon
                className={`w-4 h-4 shrink-0 transition-all duration-300 
                ${
                    isActive
                        ? "text-[#F16E22] scale-110"
                        : "text-white/30 group-hover:text-[#89CFF0] group-hover:translate-x-0.5"
                }`}
            />

            <span className="truncate tracking-wide">{item.label}</span>

            {/* Efecto de borde sutil al final del item activo */}
            {isActive && (
                <div className="absolute right-0 h-full w-[2px] bg-gradient-to-b from-transparent via-[#F16E22]/40 to-transparent" />
            )}
        </Link>
    );
}

// ─── Nav item ─────────────────────────────────────────────────────────────────
function NavItem({ item, isCollapsed }) {
    const { url } = usePage();
    const hasChildren = !!item.children?.length;

    const isActive = hasChildren
        ? item.children.some((c) => url.startsWith(c.href))
        : url === item.href;

    const [open, setOpen] = useState(isActive);

    const base =
        "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200";

    if (!hasChildren) {
        return (
            <Link
                href={item.href}
                className={`${base} ${
                    isActive
                        ? "bg-[#F16E22] text-white shadow-md shadow-[#F16E22]/20"
                        : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
            >
                <item.icon
                    className={`w-[18px] h-[18px] shrink-0 ${isActive ? "text-white" : "text-white/40"}`}
                />
                {!isCollapsed && (
                    <span className="flex-1 truncate">{item.label}</span>
                )}
            </Link>
        );
    }

    return (
        <div>
            <button
                title={isCollapsed ? item.label : undefined}
                onClick={() => setOpen((p) => !p)}
                className={`${base} ${
                    isActive
                        ? "text-white bg-white/8"
                        : "text-white/55 hover:text-white hover:bg-white/6"
                }`}
            >
                <item.icon className="w-[18px] h-[18px] shrink-0" />
                {!isCollapsed && (
                    <>
                        <span className="flex-1 text-left truncate">
                            {item.label}
                        </span>
                        <ChevronDown
                            className={`w-3.5 h-3.5 text-white/30 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                        />
                    </>
                )}
            </button>

            {!isCollapsed && open && (
                <div className="mt-0.5 ml-3 border-l border-white/10 pl-2 space-y-0.5 py-1">
                    {item.children.map((child) => (
                        <SubItem key={child.href} item={child} />
                    ))}
                </div>
            )}
        </div>
    );
}

// ─── User section ─────────────────────────────────────────────────────────────
function UserSection({ isCollapsed, isAdmin }) {
    const { auth } = usePage().props;
    const user = auth?.user;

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

    const handleLogout = () => router.post(route("logout"));

    return (
        <div
            className={` p-3 border-t border-white/8 ${isCollapsed ? "flex justify-center" : ""}`}
        >
            {isCollapsed ? (
                <button
                    onClick={handleLogout}
                    title="Cerrar sesión"
                    className="w-9 h-9 rounded-full bg-brand-gold/20 border border-brand-gold/30
                        flex items-center justify-center text-brand-gold text-xs font-bold"
                >
                    {initials}
                </button>
            ) : (
                <div className="b flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/5 transition-colors group cursor-default">
                    <div
                        className="w-8 h-8 rounded-full bg-brand-gold/20 border border-brand-gold/40
                        flex items-center justify-center text-brand-gold text-xs font-bold shrink-0"
                    >
                        {initials}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-semibold text-white truncate">
                            {user?.name ?? "Usuario"}
                        </p>
                        <p className="text-[11px] text-white/35 truncate">
                            {user?.email}
                        </p>
                    </div>
                    <button
                        onClick={handleLogout}
                        title="Cerrar sesión"
                        className="p-1.5 rounded-lg text-white/25 hover:text-red-400 hover:bg-red-400/10 transition-all"
                    >
                        <LogOut className="w-3.5 h-3.5" />
                    </button>
                </div>
            )}
        </div>
    );
}

// ─── Sidebar content ──────────────────────────────────────────────────────────
function SidebarContent({ isCollapsed, role }) {
    const isAdmin = role === "admin";
    const navItems = isAdmin ? ADMIN_NAV : HOST_NAV;
    const sysItems = isAdmin ? ADMIN_SYSTEM : HOST_SYSTEM;

    return (
        <div className="flex flex-col h-full bg-[#1B365D]">
            {" "}
            {/* Azul Oscuro Principal */}
            {/* Logo */}
            <div
                className={`flex items-center gap-3 px-5 py-5 border-b border-white/5 ${isCollapsed ? "justify-center px-3" : ""}`}
            >
                {/* Isotipo con Naranja Vibrante */}
                <div className="w-8 h-8 rounded-lg bg-[#F16E22] flex items-center justify-center shrink-0 shadow-lg shadow-[#F16E22]/20">
                    <span className="text-white font-black text-sm tracking-tight">
                        K
                    </span>
                </div>

                {!isCollapsed && (
                    <div className="min-w-0">
                        <h1 className="text-[15px] font-bold text-white leading-tight tracking-tight">
                            KOVA<span className="text-[#F16E22]">-GO</span>
                        </h1>
                        <p className="text-[10px] text-[#89CFF0]/70 font-medium tracking-widest uppercase">
                            {isAdmin ? "Admin Panel" : "Portal Anfitrión"}
                        </p>
                    </div>
                )}
            </div>
            {/* Nav */}
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5 scrollbar-hide">
                {!isCollapsed && (
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-[#4A90E2]/50 px-3 pb-2 pt-1">
                        {isAdmin ? "Gestión" : "Mi Negocio"}
                    </p>
                )}

                {navItems.map((item) => (
                    <NavItem
                        key={item.label}
                        item={item}
                        isCollapsed={isCollapsed}
                    />
                ))}

                {!isCollapsed && (
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-[#4A90E2]/50 px-3 pt-5 pb-2">
                        {isAdmin ? "Sistema" : "Cuenta"}
                    </p>
                )}

                {sysItems.map((item) => (
                    <NavItem
                        key={item.label}
                        item={item}
                        isCollapsed={isCollapsed}
                    />
                ))}
            </nav>
            {/* User Section - Con un azul ligeramente más oscuro para diferenciarlo */}
            <div
                className={`p-3 border-t border-white/5 bg-brand-navy ${isCollapsed ? "flex justify-center" : ""}`}
            >
                <UserSection isCollapsed={isCollapsed} isAdmin={isAdmin} />
            </div>
        </div>
    );
}
// ─── Sidebar principal ────────────────────────────────────────────────────────
const Sidebar = ({ isOpen, isCollapsed, onClose, role = "admin" }) => {
    return (
        <>
            {/* Desktop */}
            <aside
                className={`hidden lg:flex flex-col bg-brand-primary
                transition-all duration-300 ease-in-out shrink-0 overflow-hidden
                ${isCollapsed ? "w-[72px]" : "w-60"}`}
            >
                <SidebarContent isCollapsed={isCollapsed} role={role} />
            </aside>

            {/* Mobile drawer */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex flex-col w-64 bg-brand-primary
                shadow-2xl transition-transform duration-300 ease-in-out lg:hidden
                ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-1.5 rounded-lg text-white/30 hover:text-white hover:bg-white/10 z-10"
                >
                    <X className="w-4 h-4" />
                </button>
                <SidebarContent isCollapsed={false} role={role} />
            </aside>
        </>
    );
};

export default Sidebar;
