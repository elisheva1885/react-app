import { Button } from 'primereact/button';
import styles from "../styles/header.css";
import 'primeicons/primeicons.css';


const Header = ({onSidebarToggle}) => {

    return (
        <>
            <header className="header">
                <div className="left">
                    <Button icon="pi pi-bars" onClick={onSidebarToggle} className="p-button-text p-button-rounded large-button" />
                </div>

                <div className="right">
                    <img src="/logo (2).png" alt="Logo" className="logo" />
                </div>
            </header>

        </>
    )
}
export default Header


