import MAP from "./blob-map.json";

const M = MAP as Record<string, string>;
/** Đổi địa chỉ ảnh của bản thiết kế (/_blob/<id>) sang tệp SVG trong public/faces. */
export function face(blob: string): string {
  const id = blob.replace(/^\/_blob\//, "");
  const p = M[id];
  if (!p) throw new Error(`Không có ảnh cho ${blob}`);
  return p;
}
