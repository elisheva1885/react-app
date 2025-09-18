import React, { useRef } from 'react';
import { Sidebar } from 'primereact/sidebar';
import { Button } from 'primereact/button';
import { Ripple } from 'primereact/ripple';
import { StyleClass } from 'primereact/styleclass';
import { Link, Route, Routes } from "react-router-dom";
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import styles from "../styles/sidebar.css";

const SideBar = ({ visible, onHide }) => {
    const btnRef1 = useRef(null);

    return (
        <>
               <Sidebar visible={visible} onHide={onHide} className="custom-sidebar">
            <div className="sidebar-header">
                <h2 className="sidebar-title">News Menu</h2>
                <Button icon="pi pi-times" className="p-button-rounded p-button-text" onClick={onHide} />
            </div>

            <div className="sidebar-content">
                <ul className="sidebar-list">
                    <StyleClass nodeRef={btnRef1} selector="@next" enterFromClassName="hidden" enterActiveClassName="slidedown" leaveToClassName="hidden" leaveActiveClassName="slideup">
                        <li ref={btnRef1} className="sidebar-item">
                        <Link to="/">Home</Link>
                            <i className="pi pi-chevron-down"></i>
                            <Ripple />
                        </li>
                    </StyleClass>

                    <li className="sidebar-item">
                        <i className="pi pi-globe"></i>
                        <Link to="/World">World</Link>
                        <Ripple />
                    </li>

                    <li className="sidebar-item">
                        <i className="pi pi-chart-line"></i>
                        <Link to="/Sports">Sports</Link>
                        <Ripple />
                    </li>

                    <li className="sidebar-item">
                        <i className="pi pi-dollar"></i>
                        <Link to="/Economy">Economy</Link>
                        <Ripple />
                    </li>

                    <li className="sidebar-item">
                        <i className="pi pi-book"></i>
                        <Link to="/Culture">Culture</Link>
                        <Ripple />
                    </li>
                </ul>
            </div>
        </Sidebar>
        </>
    );
};

export default SideBar;
