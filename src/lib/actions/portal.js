// src/lib/actions/portal.js
export function portal(node) {
  const target = document.body
  target.appendChild(node)
  return {
    destroy() {
      if (node && node.parentNode === target) target.removeChild(node)
    }
  }
}
