import { useEffect } from "react";
import { useSelector } from "react-redux";
import { LuArrowLeftFromLine } from "react-icons/lu";
import RouteInfoPanel from "./sidebar/RouteInfoPanel";

const RouteSidebar = ({ isOpen, onOpen, onClose }) => {
    const selectedRoute = useSelector((state) => state.route.selectedRoute);

    useEffect(() => {
        if (selectedRoute) {
            queueMicrotask(onOpen);
        }
    }, [selectedRoute, onOpen]);

    return (
        <>
            <aside className={`map-panel map-panel--route ${isOpen ? "is-open" : ""}`} aria-label="경로 정보" aria-hidden={!isOpen} inert={!isOpen}>
                <div className="h-full min-h-0 bg-white">
                    <RouteInfoPanel route={selectedRoute} onClear={onClose} />
                </div>
            </aside>

            {!isOpen && (
                <button type="button" onClick={onOpen} className="map-panel-toggle map-panel-toggle--route" aria-label="경로 정보 열기" title="경로 정보 열기">
                    <LuArrowLeftFromLine size={22} />
                    <span className="hidden md:inline">경로 정보</span>
                </button>
            )}
        </>
    );
};

export default RouteSidebar;
