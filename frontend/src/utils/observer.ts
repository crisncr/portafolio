export const isTouch = () => "ontouchstart" in window;

// iPhone y iPad (el iPad moderno se presenta como Mac, pero con pantalla táctil).
export const isIOS = () =>
  /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
