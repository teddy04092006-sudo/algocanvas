import { bestFirst, type Grid } from './search';
export const dijkstra = (g: Grid) => bestFirst(g, () => 0);
