import MVT from "ol/format/MVT";
import VectorTileLayer from "ol/layer/VectorTile";
import VectorTileSource from "ol/source/VectorTile";
import { applyStyle } from "ol-mapbox-style";
import positrinoStyle from "./positrino.json";

// OSM 재단은 버전별 주소로 Shortbread 벡터 타일을 제공합니다.
// 서비스 주소를 변경해야 할 때는 배포 환경에서 타일 URL을 바꿀 수 있습니다.
const tileUrl = import.meta.env.VITE_OSM_VECTOR_TILE_URL || positrinoStyle.sources["versatiles-shortbread"].tiles[0];

export const createOsmPositrinoLayer = () => {
    const layer = new VectorTileLayer({
        background: "#f2f3f0",
        declutter: true,
        source: new VectorTileSource({
            format: new MVT(),
            url: tileUrl,
            maxZoom: 14,
            attributions: '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>',
        }),
    });

    // OSM 타일 소스를 유지하면서 VersaTiles의 Positrino 스타일을 적용합니다.
    applyStyle(layer, positrinoStyle, "versatiles-shortbread", { updateSource: false }).catch((error) => {
        console.error("OSM Positrino style could not be loaded", error);
    });

    return layer;
};
