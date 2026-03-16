import DashboardLayout from "@/Pages/DashboardLayout";
import { ReservationsPage } from "./Reservationsjared";

export default function Cancelaciones({ reservations, filters }) {
    return (
        <ReservationsPage
            title="Cancelaciones"
            subtitle="Reservas canceladas o rechazadas en tus propiedades"
            reservations={reservations}
            filters={filters}
            routeName="host.reservations.cancelled"
            extraCol={(r) =>
                r.cancelled_at ? (
                    <span className="text-xs text-gray-400">
                        {new Date(r.cancelled_at).toLocaleDateString("es-PE", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                        })}
                    </span>
                ) : null
            }
            columns={["Cancelada el"]}
        />
    );
}

Cancelaciones.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
