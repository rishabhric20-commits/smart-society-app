import React, { useState, useEffect } from 'react';
import { Notice } from '../../types';
import { Bell, Plus, Pin, Send, Check } from 'lucide-react';

export const AdminNoticesView: React.FC = () => {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<'ANNOUNCEMENT' | 'MAINTENANCE' | 'FESTIVAL' | 'MEETING' | 'EMERGENCY'>('ANNOUNCEMENT');
  const [isPinned, setIsPinned] = useState(false);
  const [targetTower, setTargetTower] = useState('ALL');
  const [attachmentUrl, setAttachmentUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);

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

  const handlePublishNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/notices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          content,
          category,
          isPinned,
          targetTower,
          attachmentUrl: attachmentUrl || undefined,
          author: 'Rishabh Yadav (Admin)'
        })
      });

      if (res.ok) {
        setTitle('');
        setContent('');
        setAttachmentUrl('');
        setIsPinned(false);
        fetchNotices();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">Publish Society Digital Circular & Notices</h2>
        <p className="text-xs text-slate-500 mt-1">
          Broadcast emergency water supply warnings, general meetings, festival invitations, or maintenance deadlines to all towers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Notice Creation Form */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-900 text-base">New Announcement Form</h3>

          <form onSubmit={handlePublishNotice} className="space-y-3 text-xs">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Notice Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Overhead Water Tank Cleaning"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Notice Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
              >
                <option value="ANNOUNCEMENT">General Announcement</option>
                <option value="EMERGENCY">🚨 Emergency Notice</option>
                <option value="MAINTENANCE">Maintenance Alert</option>
                <option value="FESTIVAL">🎉 Festival Celebration</option>
                <option value="MEETING">Society Meeting (AGM)</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Target Tower Scope</label>
              <select
                value={targetTower}
                onChange={(e) => setTargetTower(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
              >
                <option value="ALL">ALL TOWERS (Entire Society)</option>
                <option value="Tower A">Tower A Only</option>
                <option value="Tower B">Tower B Only</option>
                <option value="Tower C">Tower C Only</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Notice Content Body</label>
              <textarea
                rows={4}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write the complete announcement text..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Attachment Image URL (Optional)</label>
              <input
                type="url"
                value={attachmentUrl}
                onChange={(e) => setAttachmentUrl(e.target.value)}
                placeholder="e.g. https://images.unsplash.com/..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
              />
            </div>

            <div className="flex items-center space-x-2 pt-1">
              <input
                type="checkbox"
                id="pinCheckbox"
                checked={isPinned}
                onChange={(e) => setIsPinned(e.target.checked)}
                className="rounded-md border-slate-300 text-emerald-600 focus:ring-emerald-500"
              />
              <label htmlFor="pinCheckbox" className="font-semibold text-slate-800">Pin to top of resident noticeboard</label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center space-x-1.5 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'Broadcasting...' : 'Publish Notice Broadcast'}</span>
            </button>
          </form>
        </div>

        {/* Existing Notices Feed */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="font-bold text-slate-900 text-base">Active Broadcast Notices ({notices.length})</h3>

          {notices.map((n) => (
            <div key={n.id} className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-xs">
                <div className="flex items-center space-x-2">
                  {n.isPinned && <Pin className="w-3.5 h-3.5 text-amber-500" />}
                  <span className="font-bold text-slate-900">{n.title}</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 bg-slate-100 rounded-full text-slate-600">{n.category}</span>
              </div>
              <p className="text-xs text-slate-600 line-clamp-2">{n.content}</p>
              <div className="flex justify-between text-[11px] text-slate-400 pt-1">
                <span>Scope: {n.targetTower}</span>
                <span>Read by {n.readCount} residents</span>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};
