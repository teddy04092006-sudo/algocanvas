import { traverse, type Grid } from './search';
export const bfs = (g: Grid) => traverse(g, false);
