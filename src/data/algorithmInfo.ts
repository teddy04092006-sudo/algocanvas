export interface Info { name: string; kind: 'path' | 'sort'; best: string; avg: string; worst: string; space: string; guarantee: string; desc: string; code: string }
const mk = (name: string, kind: Info['kind'], best: string, avg: string, worst: string, space: string, guarantee: string, desc: string, code: string): Info =>
  ({ name, kind, best, avg, worst, space, guarantee, desc, code });
export const info = {
  dijkstra: mk("Dijkstra", 'path', 'O((V+E) log V)', 'O((V+E) log V)', 'O((V+E) log V)', 'O(V)', 'Đường ngắn nhất, kể cả có trọng số', 'Luôn mở rộng ô có chi phí từ điểm đầu nhỏ nhất.', 'lấy u có dist nhỏ nhất\nvới mỗi v kề u:\n  nếu dist[u]+w < dist[v]:\n    cập nhật v'),
  astar: mk('A*', 'path', 'O(E)', 'O((V+E) log V)', 'O((V+E) log V)', 'O(V)', 'Ngắn nhất (heuristic admissible)', 'Dijkstra cộng thêm ước lượng khoảng cách tới đích.', 'lấy u có f = g + h nhỏ nhất\nnếu u là đích: dừng\ncập nhật g, f các ô kề'),
  bfs: mk('BFS', 'path', 'O(1)', 'O(V+E)', 'O(V+E)', 'O(V)', 'Ngắn nhất chỉ khi không trọng số', 'Lan theo từng lớp bằng hàng đợi.', 'queue = [start]\nlấy u ở đầu queue\nthêm các ô kề chưa thăm'),
  dfs: mk('DFS', 'path', 'O(1)', 'O(V+E)', 'O(V+E)', 'O(V+E)', 'Không đảm bảo ngắn nhất', 'Đi sâu hết một nhánh rồi quay lui.', 'stack = [start]\nlấy u ở đỉnh stack\nđánh dấu, đẩy các ô kề'),
  quick: mk('Quick Sort', 'sort', 'O(n log n)', 'O(n log n)', 'O(n²)', 'O(log n)*', 'Không ổn định', 'Chia mảng quanh pivot. *Stack xấu nhất O(n).', 'chọn pivot\ndồn phần tử nhỏ hơn về trái\nđệ quy hai phía'),
  merge: mk('Merge Sort', 'sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', 'Ổn định', 'Chia đôi, sắp xếp rồi trộn.', 'sort(trái); sort(phải)\ntrộn hai nửa đã sắp'),
  heap: mk('Heap Sort', 'sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(1)', 'Không ổn định', 'Dựng max-heap rồi lấy lần lượt phần tử lớn nhất.', 'dựng max-heap\nlặp: đổi gốc với cuối\n  vun lại heap'),
  insertion: mk('Insertion Sort', 'sort', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Ổn định', 'Chèn từng phần tử vào phần đã sắp.', 'for i = 1..n-1:\n  đẩy a[i] sang trái\n  đến đúng chỗ'),
  bubble: mk('Bubble Sort', 'sort', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Ổn định', 'Đổi chỗ cặp kề nhau sai thứ tự.', 'lặp:\n  so sánh a[i], a[i+1]\n  đổi nếu sai thứ tự'),
};
export type AlgoId = keyof typeof info;
