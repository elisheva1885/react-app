import { useState } from "react";
import Header from "./Header"
import NewsFeed from "./NewsFeed";
import SideBar from "./SideBar";
const Home  = ()=> {
    const [sidebarVisible, setSidebarVisible] = useState(false);

    return(
        <>
 
        <Header onSidebarToggle={() => setSidebarVisible(true)} />
        <SideBar visible={sidebarVisible} onHide={() => setSidebarVisible(false)} position="left" style={{ width: '280px' }}/>
        <NewsFeed/>
        </>
    )
}
export default Home