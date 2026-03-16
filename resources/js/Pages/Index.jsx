import { Hoteles } from "@/Components/pages/index/Hoteles";
import Layout from "./Layout";
import { Preguntas } from "@/Components/pages/index/Preguntas";
import { Explicacion } from "@/Components/pages/index/Explicacion";
import { Selecction } from "@/Components/layouts/Selecction";
import { Testimonios } from "@/Components/pages/index/Testimonios";
import { Ready } from "@/Components/pages/index/Ready";

export default function Index(props) {
    return (
        <>
            <div className="font-display relative w-full min-h-screen">
                <div className="blob-bg top-0 -left-20 w-96 h-96 bg-brand-orange/50 rounded-full"></div>
                <div className="blob-bg top-1/4 -right-20 w-[500px]  h-[500px] bg-brand-orange/10 rounded-full"></div>
                <div className="absolute top-0 left-0 w-full h-full pattern-dots text-brand-navy/5 pointer-events-none"></div>

                {/* Hero Section */}
                <Selecction />

                {/*Explicacion*/}
                <Explicacion />

                {/* Districts */}
                <Hoteles properties={props.properties} />

                {/* Testimonials */}
                <Testimonios />

                <Preguntas />
                {/* CTA */}
                <Ready />
            </div>
        </>
    );
}

Index.layout = (page) => <Layout children={page} />;
