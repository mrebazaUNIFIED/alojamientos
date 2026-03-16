import DashboardLayout from "@/Pages/DashboardLayout";
import { ReservationsPage } from "./Reservationsjared";
import { Clock } from "lucide-react";

export default function Proximas({ reservations, filters }) {
    return (
        <ReservationsPage
            title="Reservas próximas"
            subtitle="Reservas pendientes y confirmadas que aún no han iniciado"
            reservations={reservations}
            filters={filters}
            routeName="host.reservations.upcoming"
        />
    );
}

Proximas.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
