// LocalStorage persistence with compact base64 encoding for the 256x256 terrain mask

const SAVE_KEY = 'ares_mars_terraform_v1';

function uint8ToBase64(arr) {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < arr.length; i += chunk) {
    binary += String.fromCharCode.apply(null, arr.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function base64ToUint8(b64) {
  const binary = atob(b64);
  const len = binary.length;
  const arr = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    arr[i] = binary.charCodeAt(i);
  }
  return arr;
}

export function hasSavedGame() {
  try {
    return Boolean(localStorage.getItem(SAVE_KEY));
  } catch {
    return false;
  }
}

export function saveGameState(state, terrain) {
  try {
    const { r, g } = terrain.exportMaskArrays();
    const payload = {
      version: 1,
      ts: Date.now(),
      state,
      maskR: uint8ToBase64(r),
      maskG: uint8ToBase64(g),
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function loadGameState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.state) return null;
    return {
      state: parsed.state,
      maskR: parsed.maskR ? base64ToUint8(parsed.maskR) : null,
      maskG: parsed.maskG ? base64ToUint8(parsed.maskG) : null,
    };
  } catch {
    return null;
  }
}

export function clearSavedGame() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // ignore
  }
}
