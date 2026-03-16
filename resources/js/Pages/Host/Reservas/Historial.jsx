import DashboardLayout from "@/Pages/DashboardLayout";
import { ReservationsPage } from "./Reservationsjared";

export default function Historial({ reservations, filters }) {
    return (
        <ReservationsPage
            title="Historial de reservas"
            subtitle="Todas las estadías completadas en tus propiedades"
            reservations={reservations}
            filters={filters}
            routeName="host.reservations.history"
        />
    );
}

Historial.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
