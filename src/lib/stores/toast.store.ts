/**
 * Avisos breves (toasts). Store externo sin Provider: cualquier hook o componente llama
 * `toast.success(...)` y el <Toaster /> del layout raíz los muestra centrados arriba.
 */
export type ToastTone = "success" | "error" | "info";

export interface ToastItem {
    id: number;
    tone: ToastTone;
    message: string;
    /** Duración total en ms (la barra de tiempo la usa para su animación). */
    duration: number;
    /** Cambia cuando el mismo aviso se repite: reinicia la barra de tiempo. */
    round: number;
    /** En pausa mientras el puntero o el foco están encima. */
    paused: boolean;
    /** Saliendo: se anima antes de quitarlo. */
    leaving: boolean;
}

export const TOAST_DURATION: Record<ToastTone, number> = { success: 4000, info: 5000, error: 7000 };
/** Lo que dura la animación de salida (igual que `.toast-leave` en globals.css). */
const LEAVE_MS = 220;
const MAX_VISIBLE = 3;

let toasts: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const timers = new Map<number, ReturnType<typeof setTimeout>>();
/** Tiempo que le queda a cada aviso y cuándo empezó a correr. */
const clocks = new Map<number, { remaining: number; startedAt: number }>();

function emit() {
    for (const listener of listeners) listener();
}

function update(id: number, change: Partial<ToastItem>) {
    toasts = toasts.map((item) => (item.id === id ? { ...item, ...change } : item));
    emit();
}

function startTimer(id: number, remaining: number) {
    clearTimeout(timers.get(id));
    clocks.set(id, { remaining, startedAt: Date.now() });
    timers.set(id, setTimeout(() => dismissToast(id), remaining));
}

/** Cierra el aviso: primero la animación de salida, luego se quita. */
export function dismissToast(id: number) {
    clearTimeout(timers.get(id));
    timers.delete(id);
    clocks.delete(id);
    const item = toasts.find((t) => t.id === id);
    if (!item || item.leaving) return;
    update(id, { leaving: true });
    setTimeout(() => {
        toasts = toasts.filter((t) => t.id !== id);
        emit();
    }, LEAVE_MS);
}

/** Pausa el cierre automático (y la barra de tiempo) mientras el puntero o el foco están sobre el aviso. */
export function holdToast(id: number) {
    const clock = clocks.get(id);
    if (!clock || !timers.has(id)) return;
    clearTimeout(timers.get(id));
    timers.delete(id);
    clocks.set(id, { remaining: Math.max(0, clock.remaining - (Date.now() - clock.startedAt)), startedAt: Date.now() });
    update(id, { paused: true });
}

/** Reanuda el cierre con el tiempo que le quedaba. */
export function releaseToast(id: number) {
    const clock = clocks.get(id);
    if (!clock || timers.has(id)) return;
    startTimer(id, clock.remaining);
    update(id, { paused: false });
}

function show(tone: ToastTone, message: string): number {
    const duration = TOAST_DURATION[tone];
    // El mismo mensaje dos veces seguidas no se apila: se reinicia su tiempo.
    const repeated = toasts.find((item) => item.tone === tone && item.message === message && !item.leaving);
    if (repeated) {
        startTimer(repeated.id, duration);
        update(repeated.id, { round: repeated.round + 1, paused: false });
        return repeated.id;
    }
    const id = nextId++;
    toasts = [...toasts, { id, tone, message, duration, round: 0, paused: false, leaving: false }];
    const visible = toasts.filter((item) => !item.leaving);
    for (const old of visible.slice(0, Math.max(0, visible.length - MAX_VISIBLE))) dismissToast(old.id);
    startTimer(id, duration);
    emit();
    return id;
}

export const toast = {
    success: (message: string) => show("success", message),
    error: (message: string) => show("error", message),
    info: (message: string) => show("info", message),
};

export function subscribeToToasts(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export const getToasts = () => toasts;
const EMPTY: ToastItem[] = [];
export const getServerToasts = () => EMPTY;
