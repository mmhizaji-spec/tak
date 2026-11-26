import React from 'react';
import { Bell, CheckCheck, X } from 'lucide-react';
import { NotificationItem } from '../types/taksize';

interface NotificationsDrawerProps {
  notifications: NotificationItem[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onOpenNotification: (notif: NotificationItem) => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  notifications,
  onClose,
  onMarkAllRead,
  onOpenNotification,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full bg-white dark:bg-[#141627] text-[#141625] dark:text-white border-r border-slate-200 dark:border-white/10 p-5 flex flex-col shadow-2xl"
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/10">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#F0142F]" />
            <h2 className="text-base font-extrabold">اعلان‌های تک‌سایز</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F0142F] cursor-pointer"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>خوانده شد</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن اعلان‌ها"
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {notifications.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                onOpenNotification(n);
                onClose();
              }}
              className={`w-full text-right p-4 rounded-2xl border transition-colors cursor-pointer ${
                n.read
                  ? 'border-slate-200/80 dark:border-white/10 opacity-75'
                  : 'border-[#F0142F]/40 bg-[#F0142F]/5'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-extrabold">{n.title}</span>
                <span className="text-[11px] opacity-60">{n.timeAgo}</span>
              </div>
              <p className="text-xs opacity-80 leading-relaxed">{n.body}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
