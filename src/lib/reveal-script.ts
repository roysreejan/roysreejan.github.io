/** Runs in <head> before paint: turns scroll reveals on only when JS works and motion is allowed.
 *  Failsafe: if RevealObserver has not started within 6s, reveal is switched off so nothing stays hidden.
 *  Server-safe (no imports), like theme-script. */
export const revealInitScript = `try{var d=document.documentElement;if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver" in window){d.dataset.reveal="on";setTimeout(function(){if(!d.dataset.revealReady)delete d.dataset.reveal},6000)}}catch(e){}`;
