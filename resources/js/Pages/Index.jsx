import { Hoteles } from '@/Components/pages/index/Hoteles';
import Layout from './Layout';
import { Preguntas } from '@/Components/pages/index/Preguntas';
import { Explicacion } from '@/Components/pages/index/Explicacion';
import { Selecction } from '@/Components/layouts/Selecction';

export default function Index(props) {
    return (
        <>
            <Selecction />

            <Explicacion />
            <Hoteles />

            <Preguntas />
        </>
    );
}

Index.layout = page => <Layout children={page} />;
