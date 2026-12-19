import { useCallback, useState } from "react";
import MainMap from "./components/MainMap";
import RouteSidebar from "./components/RouteSidebar";
import Sidebar from "./components/Sidebar";
import { LuPanelLeftOpen } from "react-icons/lu";

function App() {
    const [sidebarOpen, setSidebarOpen] = useState(() => !window.matchMedia("(max-width: 767px)").matches);
    const [routeOpen, setRouteOpen] = useState(false);

    const handleSearchOpen = () => {
        if (window.matchMedia("(max-width: 767px)").matches) setRouteOpen(false);
        setSidebarOpen(true);
    };

    const handleRouteOpen = useCallback(() => {
        if (window.matchMedia("(max-width: 767px)").matches) setSidebarOpen(false);
        setRouteOpen(true);
    }, []);

    return (
        <main className="map-shell">
            <MainMap />
            <Sidebar sidebarOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <RouteSidebar isOpen={routeOpen} onOpen={handleRouteOpen} onClose={() => setRouteOpen(false)} />

            {!sidebarOpen && (
                <button type="button" onClick={handleSearchOpen} className="map-panel-toggle map-panel-toggle--search" aria-label="음식점 찾기 열기" title="음식점 찾기 열기">
                    <LuPanelLeftOpen size={22} />
                    <span className="hidden md:inline">음식점 찾기</span>
                </button>
            )}
        </main>
    );
}

export default App;
