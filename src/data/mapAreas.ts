export interface MapArea {
  id: string;
  name: string;
  width: number;
  height: number;
  url: string;
}

export const MAP_AREAS: Record<string, MapArea> = {
  A: { id: 'A', name: 'エリアA', width: 842, height: 1191, url: '/maps/A池袋キャンパス_植栽図（2023年）.png' },
  B: { id: 'B', name: 'エリアB', width: 842, height: 1191, url: '/maps/B池袋キャンパス_植栽図（2023年）.png' },
  C: { id: 'C', name: 'エリアC', width: 1191, height: 842, url: '/maps/C池袋キャンパス_植栽図（2023年）.png' },
  D: { id: 'D', name: 'エリアD', width: 1191, height: 842, url: '/maps/D池袋キャンパス_植栽図（2023年）.png' },
  E: { id: 'E', name: 'エリアE', width: 1191, height: 842, url: '/maps/E池袋キャンパス_植栽図（2023年）.png' },
  F: { id: 'F', name: 'エリアF', width: 1191, height: 842, url: '/maps/F池袋キャンパス_植栽図（2023年）.png' },
  G: { id: 'G', name: 'エリアG', width: 1191, height: 842, url: '/maps/G池袋キャンパス_植栽図（2023年）.png' },
  H: { id: 'H', name: 'エリアH', width: 1191, height: 842, url: '/maps/H池袋キャンパス_植栽図（2023年）.png' },
  I: { id: 'I', name: 'エリアI', width: 842, height: 1191, url: '/maps/I池袋キャンパス_植栽図（2023年）.png' },
};
