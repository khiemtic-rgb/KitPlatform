import { unstableSetRender } from 'antd';
import { createRoot, type Root } from 'react-dom/client';

/**
 * antd 5 chỉ vẽ được `message.*`, `notification.*`, `Modal.confirm` gọi ngoài component trên React 16–18.
 * Với React 19 các lời gọi đó im lặng, không báo lỗi. Khai báo cách vẽ mới ở đây; bỏ khi lên antd 6.
 */
const roots = new WeakMap<Element | DocumentFragment, Root>();

unstableSetRender((node, container) => {
  let root = roots.get(container);
  if (!root) {
    root = createRoot(container);
    roots.set(container, root);
  }
  root.render(node);
  return async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
    root.unmount();
    roots.delete(container);
  };
});
