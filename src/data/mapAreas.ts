export interface MapArea {
  id: string;
  name: string;
  width: number;
  height: number;
  url: string;
}

export const MAP_AREAS: Record<string, MapArea> = {
  A: { id: 'A', name: 'エリアA', width: 842, height: 1191, url: '/maps/map_a.png' },
  B: { id: 'B', name: 'エリアB', width: 842, height: 1191, url: '/maps/map_b.png' },
  C: { id: 'C', name: 'エリアC', width: 1191, height: 842, url: '/maps/map_c.png' },
  D: { id: 'D', name: 'エリアD', width: 1191, height: 842, url: '/maps/map_d.png' },
  E: { id: 'E', name: 'エリアE', width: 1191, height: 842, url: '/maps/map_e.png' },
  F: { id: 'F', name: 'エリアF', width: 1191, height: 842, url: '/maps/map_f.png' },
  G: { id: 'G', name: 'エリアG', width: 1191, height: 842, url: '/maps/map_g.png' },
  H: { id: 'H', name: 'エリアH', width: 1191, height: 842, url: '/maps/map_h.png' },
  I: { id: 'I', name: 'エリアI', width: 842, height: 1191, url: '/maps/map_i.png' },
};
