/**
 * Menú lateral de escritorio abierto u oculto. Se guarda en localStorage y se aplica como
 * `data-sidebar` en <html>: el CSS anima el cambio y un script inline lo aplica antes del
 * primer pintado, así no parpadea al cargar.
 */

const STORAGE_KEY = "novaclass-sidebar";
const COLLAPSED = "collapsed";
const CHANGE_EVENT = "novaclass-sidebar-change";

export function isSidebarCollapsed(): boolean {
    return document.documentElement.dataset.sidebar === COLLAPSED;
}

export function setSidebarCollapsed(collapsed: boolean): void {
    const root = document.documentElement;
    if (collapsed) root.dataset.sidebar = COLLAPSED;
    else delete root.dataset.sidebar;
    try {
        localStorage.setItem(STORAGE_KEY, collapsed ? COLLAPSED : "open");
    } catch {
        // Sin localStorage: la preferencia solo dura mientras la página siga abierta.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeToSidebar(callback: () => void): () => void {
    window.addEventListener(CHANGE_EVENT, callback);
    return () => window.removeEventListener(CHANGE_EVENT, callback);
}

/** Script inline para <head>: aplica la preferencia guardada antes de pintar. */
export const sidebarInitScript = `(function(){try{if(localStorage.getItem(${JSON.stringify(
    STORAGE_KEY
)})===${JSON.stringify(COLLAPSED)})document.documentElement.dataset.sidebar=${JSON.stringify(COLLAPSED)}}catch(e){}})()`;
