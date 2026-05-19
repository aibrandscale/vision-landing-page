let lockedScrollY = 0;
let locked = false;

export function lockBodyScroll() {
  if (locked) return;
  lockedScrollY = window.scrollY;
  const body = document.body;
  body.style.position = "fixed";
  body.style.top = `-${lockedScrollY}px`;
  body.style.left = "0";
  body.style.right = "0";
  body.style.width = "100%";
  body.style.overflow = "hidden";
  locked = true;
}

export function unlockBodyScroll() {
  if (!locked) return;
  const body = document.body;
  body.style.position = "";
  body.style.top = "";
  body.style.left = "";
  body.style.right = "";
  body.style.width = "";
  body.style.overflow = "";
  window.scrollTo(0, lockedScrollY);
  locked = false;
}
