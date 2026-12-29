import type { NotificationList } from "@/interfaces/notification.interface";
import { apiRequest } from "@/lib/services/api.service";

/** Avisos de la campana. */
export const listNotifications = (limit = 20) => apiRequest<NotificationList>(`/notificaciones?limite=${limit}`);
export const markNotificationRead = (id: string) => apiRequest<void>(`/notificaciones/${id}/leida`, { method: "POST" });
export const markAllNotificationsRead = () => apiRequest<void>("/notificaciones/leidas", { method: "POST" });
