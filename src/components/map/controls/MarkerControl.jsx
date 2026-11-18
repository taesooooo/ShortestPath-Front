import { LuMapPin } from "react-icons/lu";

const MarkerControl = ({ markerPlacementType, onStartMarker, onEndMarker }) => {
    return (
        <div className="flex items-center justify-center gap-1 border-l border-slate-200 pl-2">
            <button type="button" disabled={Boolean(markerPlacementType)} onClick={() => onStartMarker(false)} className={`flex items-center gap-1 rounded-lg px-2 py-1 font-medium transition-colors disabled:cursor-default ${markerPlacementType === "start" ? "bg-blue-100 text-blue-800" : "text-blue-700 hover:bg-blue-50"}`}>
                <LuMapPin className="block h-5 w-5" />
                <span className="leading-none">출발</span>
            </button>

            <button type="button" disabled={Boolean(markerPlacementType)} onClick={() => onEndMarker(false)} className={`flex items-center gap-1 rounded-lg px-2 py-1 font-medium transition-colors disabled:cursor-default ${markerPlacementType === "end" ? "bg-red-100 text-red-800" : "text-red-700 hover:bg-red-50"}`}>
                <LuMapPin className="block h-5 w-5" />
                <span className="leading-none">도착</span>
            </button>
        </div>
    );
};

export default MarkerControl;
