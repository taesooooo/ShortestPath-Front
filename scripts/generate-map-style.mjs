import { writeFileSync } from "node:fs";
import { osm } from "@versatiles/style";

const style = osm({ theme: "positrino", projection: "mercator" });
const sourceId = "versatiles-shortbread";

// OpenLayers에서 내부 무늬 이미지를 URL로 다시 불러오는 오류를 피합니다.
// 해당 레이어에는 Positrino가 지정한 단색 채우기가 그대로 적용됩니다.
for (const layer of style.layers) {
    if (layer.type === "fill" && layer.paint?.["fill-pattern"]) {
        delete layer.paint["fill-pattern"];
    }
}

style.sources[sourceId] = {
    type: "vector",
    tiles: ["https://vector.openstreetmap.org/shortbread_v1/{z}/{x}/{y}.mvt"],
    minzoom: 0,
    maxzoom: 14,
    attribution: '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>',
};

const { version, name, metadata, glyphs, sprite, sources, layers } = style;
const output = { version, name, metadata, glyphs, sprite, sources, layers };
writeFileSync(new URL("../src/map/positrino.json", import.meta.url), `${JSON.stringify(output, null, 2)}\n`);
