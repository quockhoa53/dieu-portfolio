import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { type ContactMessage } from '../../data/contactData';
import { Search, X, Clipboard, Building, Mail } from 'lucide-react';


export const Contacts: React.FC = () => {
  const { contacts, updateContactStatus } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  
  // Drawer detail state
  const [selectedMsg, setSelectedMsg] = useState<ContactMessage | null>(null);

  // Edit internal notes inside drawer state
  const [internalNotes, setInternalNotes] = useState('');

  const handleOpenDetail = (msg: ContactMessage) => {
    setSelectedMsg(msg);
    setInternalNotes(msg.notes || '');
  };

  const handleSaveNotes = () => {
    if (!selectedMsg) return;
    updateContactStatus(selectedMsg.id, selectedMsg.status, internalNotes);
    setSelectedMsg(prev => prev ? { ...prev, notes: internalNotes } : null);
    // Simple alert
    alert('Đã cập nhật ghi chú thành công!');
  };

  const handleStatusChange = (msg: ContactMessage, status: ContactMessage['status']) => {
    updateContactStatus(msg.id, status, msg.notes);
    setSelectedMsg(prev => prev ? { ...prev, status } : null);
  };

  const getStatusBadge = (s: ContactMessage['status']) => {
    switch (s) {
      case 'New': return 'bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/25';
      case 'Contacted': return 'bg-brand-violet/15 text-brand-violet border border-brand-violet/25';
      case 'In Discussion': return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'Closed': return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'Spam': return 'bg-red-500/10 text-red-400 border border-red-500/20';
      default: return 'bg-white/5 text-gray-400';
    }
  };

  const filteredContacts = contacts.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        (c.company && c.company.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchStatus = selectedStatus === 'All' || c.status === selectedStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="flex flex-col gap-6">
      
      {/* Table controls */}
      <div className="flex flex-col sm:flex-row items-center gap-4 justify-between bg-brand-card border border-brand-border p-4 rounded-2xl">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Search bar */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm danh bạ..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none"
            />
          </div>
          {/* Status filter */}
          <select
            value={selectedStatus}
            onChange={e => setSelectedStatus(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-gray-300 focus:outline-none cursor-pointer"
          >
            <option value="All" className="bg-brand-card">Tất cả trạng thái</option>
            <option value="New" className="bg-brand-card">Mới (New)</option>
            <option value="Contacted" className="bg-brand-card">Đã liên hệ</option>
            <option value="In Discussion" className="bg-brand-card">Đang trao đổi</option>
            <option value="Closed" className="bg-brand-card">Đã đóng (Hợp đồng)</option>
            <option value="Spam" className="bg-brand-card">Spam</option>
          </select>
        </div>
      </div>

      {/* Table contents */}
      <div className="bg-brand-card border border-brand-border rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-brand-border bg-white/2 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                <th className="py-4 px-5">Tên khách hàng</th>
                <th className="py-4 px-5">Dịch vụ yêu cầu</th>
                <th className="py-4 px-5">Ngân sách</th>
                <th className="py-4 px-5">Ngày gửi</th>
                <th className="py-4 px-5">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="text-xs text-gray-300 divide-y divide-brand-border/60">
              {filteredContacts.map(msg => (
                <tr
                  key={msg.id}
                  onClick={() => handleOpenDetail(msg)}
                  className="hover:bg-white/1 cursor-pointer"
                >
                  {/* Name and company */}
                  <td className="py-4 px-5">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-bold text-white">{msg.name}</span>
                      <span className="text-[10px] text-gray-500">{msg.company || 'Cá nhân'} · {msg.email}</span>
                    </div>
                  </td>

                  {/* Service */}
                  <td className="py-4 px-5">
                    <span className="text-brand-fuchsia font-semibold">{msg.serviceInterested}</span>
                  </td>

                  {/* Budget */}
                  <td className="py-4 px-5 text-gray-400 font-medium">{msg.budget}</td>

                  {/* Date */}
                  <td className="py-4 px-5 text-gray-500 font-medium">{msg.createdDate}</td>

                  {/* Status Badge */}
                  <td className="py-4 px-5">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${getStatusBadge(msg.status)}`}>
                      {msg.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Message detail Drawer */}
      {selectedMsg && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <div onClick={() => setSelectedMsg(null)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          
          <div className="relative w-full max-w-md bg-brand-bg border-l border-brand-border h-full flex flex-col z-10 animate-slide-in shadow-2xl">
            {/* Header */}
            <div className="p-6 border-b border-brand-border flex items-center justify-between">
              <span className="text-[10px] text-brand-fuchsia font-semibold uppercase">Chi tiết yêu cầu hợp tác</span>
              <button
                onClick={() => setSelectedMsg(null)}
                className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Scrollable details */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
              {/* Client Info cards */}
              <div className="bg-brand-card border border-brand-border p-4 rounded-xl space-y-3.5 text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 text-brand-cyan">
                    <Building className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] text-gray-500 uppercase">Khách hàng / Công ty</span>
                    <span className="text-white font-bold mt-0.5">{selectedMsg.name} {selectedMsg.company ? `(${selectedMsg.company})` : ''}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 text-brand-fuchsia">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] text-gray-500 uppercase">Email</span>
                    <span className="text-white font-semibold mt-0.5">{selectedMsg.email}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 text-brand-violet">
                    <Clipboard className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] text-gray-500 uppercase">Ngân sách dự toán</span>
                    <span className="text-white font-semibold mt-0.5">{selectedMsg.budget}</span>
                  </div>
                </div>
              </div>

              {/* Message text content */}
              <div className="flex flex-col gap-2 text-xs">
                <span className="text-[10px] text-gray-500 font-bold uppercase">Nội dung tin nhắn yêu cầu</span>
                <p className="text-gray-300 leading-relaxed bg-brand-card border border-brand-border p-4 rounded-xl font-mono">
                  "{selectedMsg.message}"
                </p>
              </div>

              {/* Status workflow selector */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-gray-500 font-bold uppercase">Cập nhật trạng thái liên hệ</label>
                <select
                  value={selectedMsg.status}
                  onChange={(e) => handleStatusChange(selectedMsg, e.target.value as any)}
                  className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                >
                  <option value="New">Mới (New)</option>
                  <option value="Contacted">Đã liên hệ</option>
                  <option value="In Discussion">Đang thảo luận</option>
                  <option value="Closed">Đã ký kết hợp đồng (Closed)</option>
                  <option value="Spam">Spam</option>
                </select>
              </div>

              {/* Internal notes editable section */}
              <div className="flex flex-col gap-2.5">
                <label className="text-[10px] text-gray-500 font-bold uppercase">Ghi chú nội bộ hệ thống</label>
                <textarea
                  rows={4}
                  placeholder="Ghi lại tiến trình trao đổi, ý kiến khách hàng sau cuộc gọi..."
                  value={internalNotes}
                  onChange={e => setInternalNotes(e.target.value)}
                  className="bg-brand-card border border-white/10 rounded-xl px-3.5 py-3 text-xs text-white focus:outline-none resize-none font-mono"
                />
                <button
                  onClick={handleSaveNotes}
                  className="self-end px-4 py-2 bg-brand-cyan text-brand-bg font-bold text-[10px] uppercase rounded-lg hover:shadow-md cursor-pointer"
                >
                  Lưu ghi chú
                </button>
              </div>
            </div>

            {/* Footer trigger */}
            <div className="p-4 border-t border-brand-border flex justify-end">
              <button
                onClick={() => setSelectedMsg(null)}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-white hover:bg-white/10 cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Contacts;
