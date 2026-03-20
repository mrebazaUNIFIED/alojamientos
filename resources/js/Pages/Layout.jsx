import { Footer } from "@/Components/layouts/Footer";
import { Nav } from "@/Components/layouts/Nav";
import { ScrollToTop } from "@/Components/scroll/ScrollToTop";
import ToastContainer from "@/Components/ui/ToastContainer";
import "../../css/index.css";

export default function Layout({ children }) {
    return (
        <>
            <div className=" bg-brand-background_light  text-slate-900 overflow-x-hidden">
                <Nav />
                <main>{children}</main>
                <Footer />
                <ToastContainer />
            </div>
        </>
    );
}
