import MarkerControl from "./MarkerControl";
import Zoom from "./Zoom";

const ControlContainer = (props) => {
    const { zoomLevel, markerPlacementType, onZoomIn, onZoomOut, onStartMarker, onEndMarker } = props;

    return (
        <div className="map-controls absolute left-1/2 top-4 z-10 flex h-11 w-96 max-w-[calc(100%-2rem)] -translate-x-1/2 items-center justify-evenly rounded-xl border border-slate-200 bg-white px-2 shadow-lg">
            <Zoom zoomLevel={zoomLevel} onZoomIn={onZoomIn} onZoomOut={onZoomOut} />
            <MarkerControl markerPlacementType={markerPlacementType} onStartMarker={onStartMarker} onEndMarker={onEndMarker} />
        </div>
    );
};

export default ControlContainer;
