import React from "react";
import { usePage } from "@inertiajs/react";
import Layout from "../Layout";

export default function HotelDetails() {
    const { property } = usePage().props;

    return (
        <div>
            <div>
                <div>
                    <div>

                        <div>
                            estrellas
                        </div>

                        <p>nombre hotel</p>

                        <div>
                            Ubicacion
                        </div>

                        <div>
                            Images
                        </div>
                    </div>

                    <div>
                        <div>
                            Resumen comentario
                        </div>
                        <div>
                            Ubicacion
                        </div>
                    </div>
                </div>


                <div>
                    Description
                </div>


                <div>
                    Servicios populares
                </div>


                <div>
                    Disponibilidad


                    <div>
                        Habitaciones
                    </div>
                </div>

                <div>
                    Comentarios
                </div>

                <div>
                    Normas
                </div>
            </div>


        </div>
    );
}

HotelDetails.layout = (page) => <Layout>{page}</Layout>;
