export function getFromLocalStorage(key, defaultValue) {
  try {
    const savedValue = localStorage.getItem(key);
    if (!savedValue) return defaultValue;
    return JSON.parse(savedValue);
  } catch (error) {
    console.error("LocalStorage read error:", error);
    return defaultValue;
  }
}

export function saveToLocalStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("LocalStorage save error:", error);
  }
}

export function removeFromLocalStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error("LocalStorage remove error:", error);
  }
}
