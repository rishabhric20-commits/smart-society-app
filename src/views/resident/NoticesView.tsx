import React, { useState, useEffect } from 'react';
import { Notice } from '../../types';
import { Bell, Pin, Eye, Image as ImageIcon, Calendar, User, FileText } from 'lucide-react';

export const NoticesView: React.FC = () => {
  const [notices, setNotices] = useState<Notice[]>([]);

  const fetchNotices = async () => {
    try {
      const res = await fetch('/api/notices');
      if (res.ok) {
        const data = await res.json();
        setNotices(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleMarkRead = async (id: string) => {
    try {
      await fetch(`/api/notices/${id}/read`, { method: 'POST' });
      fetchNotices();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">Society Digital Notice Board</h2>
        <p className="text-xs text-slate-500 mt-1">
          Official society announcements, water shutdown schedules, maintenance updates, and festival invitations.
        </p>
      </div>

      {/* Notices Feed */}
      <div className="space-y-4">
        {notices.map((notice) => (
          <div
            key={notice.id}
            className={`bg-white rounded-2xl border p-5 shadow-xs transition-all space-y-3 ${
              notice.isPinned ? 'border-amber-300 bg-amber-50/20 ring-1 ring-amber-400/30' : 'border-slate-200'
            }`}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                {notice.isPinned && (
                  <span className="p-1 rounded-md bg-amber-100 text-amber-800" title="Pinned Announcement">
                    <Pin className="w-3.5 h-3.5" />
                  </span>
                )}
                <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 bg-slate-100 text-slate-800 rounded-full">
                  {notice.category}
                </span>
                <span className="text-xs text-slate-400">Target: {notice.targetTower}</span>
              </div>

              <div className="flex items-center space-x-2 text-xs text-slate-400">
                <Calendar className="w-3.5 h-3.5" />
                <span>{new Date(notice.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
              </div>
            </div>

            {/* Title & Body */}
            <div className="space-y-2">
              <h3 className="text-base font-bold text-slate-900 leading-snug">{notice.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">{notice.content}</p>
            </div>

            {/* Attachment preview if any */}
            {notice.attachmentUrl && (
              <div className="relative rounded-xl overflow-hidden max-w-md border border-slate-200">
                <img src={notice.attachmentUrl} alt="Notice Circular" className="w-full h-48 object-cover" />
                <span className="absolute bottom-2 left-2 bg-slate-900/80 text-white text-[10px] px-2 py-0.5 rounded-md backdrop-blur-xs flex items-center space-x-1">
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Circular Image Attachment</span>
                </span>
              </div>
            )}

            {/* Footer Author & Read Stats */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <div className="flex items-center space-x-1.5">
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>Published by: <strong>{notice.author}</strong></span>
              </div>

              <button
                type="button"
                onClick={() => handleMarkRead(notice.id)}
                className="flex items-center space-x-1 text-slate-600 hover:text-slate-900 font-semibold"
              >
                <Eye className="w-3.5 h-3.5 text-slate-400" />
                <span>Read by {notice.readCount} residents</span>
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
