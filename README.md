# AlgoCanvas
Trực quan hóa thuật toán tìm đường và sắp xếp, chạy hoàn toàn trên trình duyệt.
*Interactive pathfinding and sorting visualizer, fully client-side.*

## Chạy cục bộ / Run locally
```bash
npm install && npm run dev
```
Deploy: import repo vào Vercel (đã có `vercel.json`). / Import the repo into Vercel.

## Sử dụng / Usage
- Kéo ô xanh/đỏ để đổi điểm đầu/cuối; kéo chuột để vẽ tường, bùn (chi phí 5) hoặc tẩy. / Drag start and end; paint walls, mud (cost 5) or erase.
- BFS và DFS bỏ qua trọng số khi tìm kiếm. / BFS and DFS ignore weights while searching.

## Độ phức tạp / Complexity
| Algorithm | Best | Average | Worst | Space | Shortest / Stable |
|---|---|---|---|---|---|
| Dijkstra* | O((V+E) log V) | O((V+E) log V) | O((V+E) log V) | O(V) | Shortest (weighted) |
| A** | O(E) | O((V+E) log V) | O((V+E) log V) | O(V) | Shortest (admissible h) |
| BFS | O(1) | O(V+E) | O(V+E) | O(V) | Shortest (unweighted) |
| DFS | O(1) | O(V+E) | O(V+E) | O(V+E) | No |
| Quick | O(n log n) | O(n log n) | O(n²) | O(log n) avg, O(n) worst | Unstable |
| Merge | O(n log n) | O(n log n) | O(n log n) | O(n) | Stable |
| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) | Unstable |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | Stable |
| Bubble | O(n) | O(n²) | O(n²) | O(1) | Stable |

\* Lý thuyết dùng binary heap; bản cài đặt này quét mảng để lấy min (O(V²)), đủ nhanh cho lưới 25×51.
*Theoretical bounds assume a binary heap; this build uses a linear scan for the minimum, fine for a 25×51 grid.*

## Kiến trúc / Architecture
```mermaid
flowchart LR
  UI[React components] --> P[pathfinding/*] --> S[Steps + path]
  UI --> Q[sorting/*] --> O[Op log]
  S --> A[requestAnimationFrame playback]
  O --> A
  A --> C[Canvas 2D]
  A --> W[Web Audio]
```
