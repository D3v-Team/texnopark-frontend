import { Component } from 'react';

let supported;
/** WebGL bormi? (bir marta tekshiriladi) */
function hasWebGL() {
  if (supported !== undefined) return supported;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    supported = Boolean(gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    supported = false;
  }
  return supported;
}

/**
 * 3D sahna uchun himoya: WebGL yo'q yoki sahna xato bersa — `fallback` ko'rsatiladi.
 * Busiz three.js xatosi butun sahifani bo'sh qoldirardi (eski qurilmalar, GPU o'chirilgan
 * brauzerlar va WebGL'siz ishlaydigan qidiruv robotlarida sahifa matni ham yo'qolardi).
 */
export default class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) console.warn('[3D] sahna o‘chirildi:', error?.message);
  }

  render() {
    const { fallback = null, children } = this.props;
    if (this.state.failed || !hasWebGL()) return fallback;
    return children;
  }
}
