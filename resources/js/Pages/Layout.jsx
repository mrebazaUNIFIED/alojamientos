import { Footer } from '@/Components/layouts/Footer';
import { Nav } from '@/Components/layouts/Nav';
import { ScrollToTop } from '@/Components/scroll/ScrollToTop';

export default function Layout({ children }) {
    return (
        <>
            <Nav />
            <main>
                {children}
            </main>
            <ScrollToTop />

            <Footer />
        </>
    );
}
