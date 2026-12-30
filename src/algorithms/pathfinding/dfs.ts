import { traverse, type Grid } from './search';
export const dfs = (g: Grid) => traverse(g, true);
