import DashboardLayout from "@/Pages/DashboardLayout";
import { ReservationsPage } from "./Reservationsjared";

export default function Activas({ reservations, filters }) {
    return (
        <ReservationsPage
            title="Reservas activas"
            subtitle="Huéspedes que están alojados en este momento"
            reservations={reservations}
            filters={filters}
            routeName="host.reservations.active"
        />
    );
}

Activas.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
