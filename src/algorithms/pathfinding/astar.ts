import { bestFirst, type Grid } from './search';
export type Heuristic = 'manhattan' | 'euclidean';
export const astar = (g: Grid, type: Heuristic = 'manhattan') => bestFirst(g, i => {
  const dr = Math.abs(Math.floor(i / g.cols) - Math.floor(g.end / g.cols)), dc = Math.abs((i % g.cols) - (g.end % g.cols));
  return type === 'manhattan' ? dr + dc : Math.hypot(dr, dc);
});
