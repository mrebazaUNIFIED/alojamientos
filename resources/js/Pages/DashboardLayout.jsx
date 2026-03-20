import { useState } from "react";
import { usePage } from "@inertiajs/react";
import Header from "@/Components/layouts/Header";
import Sidebar from "@/Components/layouts/Sidebar";
import ToastContainer from "@/Components/ui/ToastContainer";

export default function DashboardLayout({ children }) {
    const { auth } = usePage().props;
    const role = auth.user?.role ?? "admin";

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex overflow-hidden">
            {/* Overlay para móvil */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-[#1B365D]/40 backdrop-blur-sm lg:hidden transition-opacity"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <Sidebar
                isOpen={sidebarOpen}
                isCollapsed={sidebarCollapsed}
                onClose={() => setSidebarOpen(false)}
                role={role}
            />

            <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
                <Header
                    onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
                    sidebarCollapsed={sidebarCollapsed}
                    onToggleCollapse={() =>
                        setSidebarCollapsed(!sidebarCollapsed)
                    }
                    role={role}
                />

                <main className="flex-1 overflow-y-auto scroll-smooth">
                    <div className="p-4 md:p-8 max-w-[1600px] mx-auto">
                        {/* Aquí podrías añadir un breadcrumb dinámico en el futuro */}
                        {children}
                    </div>
                </main>
                <ToastContainer />
            </div>
        </div>
    );
}
