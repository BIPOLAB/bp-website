// src/lib/actions/clickOutside.js
export function clickOutside(node, handler) {
  const onClick = (e) => {
    if (!node.contains(e.target)) handler?.();
  };
  document.addEventListener('mousedown', onClick);
  return {
    destroy() {
      document.removeEventListener('mousedown', onClick);
    }
  };
}
