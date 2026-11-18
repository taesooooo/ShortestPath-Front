import { LuPlus } from "react-icons/lu";
import { LuMinus } from "react-icons/lu";

const Zoom = (props) => {
    const { zoomLevel, onZoomIn, onZoomOut } = props;

    return (
        <div className="flex flex-row items-center h-full">
            <div className="flex items-center gap-2">
                <button type="button" id="zoom-out" aria-label="축소" onClick={onZoomOut} className="rounded-md bg-slate-100 p-1 text-slate-800 hover:bg-slate-200">
                    <LuMinus className="h-5 w-5" />
                </button>
                <span className="min-w-5 text-center text-sm font-semibold text-slate-700">{zoomLevel}</span>
                <button type="button" id="zoom-in" aria-label="확대" onClick={onZoomIn} className="rounded-md bg-slate-100 p-1 text-slate-800 hover:bg-slate-200">
                    <LuPlus className="h-5 w-5" />
                </button>
            </div>
        </div>
    );
};

export default Zoom;
