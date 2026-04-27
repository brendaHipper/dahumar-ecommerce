import { Header } from "../shared/components/layout/Header"
import { Footer } from "../shared/components/layout/Footer";
import { MainContent } from "../shared/components/layout/MainContent";

export const HomePage = () => {
    return (
        <div className="main-container">
            <Header />
            <MainContent />
            <Footer />
        </div>
    );
};