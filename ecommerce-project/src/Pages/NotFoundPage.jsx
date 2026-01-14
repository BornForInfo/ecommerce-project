import { Header } from "../components/Header"
import './NotFoundPage.css'

export function NotFoundPage (){
    return (
        < >
            <Header />
            <div className = "error-page">Page not found</div>
        </>
    );
}