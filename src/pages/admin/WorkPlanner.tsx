import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { type Task, campaignsData } from '../../data/plannerData';
import { 
  Plus, 
  Calendar, 
  CheckSquare, 
  X, 
  Bot, 
  Check, 
  MoveRight 
} from 'lucide-react';

export const WorkPlanner: React.FC = () => {
  const { tasks, addTask, updateTask, deleteTask } = useApp();
  const [activeView, setActiveView] = useState<'kanban' | 'list'>('kanban');

  // Drawer modal states
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  // Form states
  const [newTaskValues, setNewTaskValues] = useState({
    title: '',
    description: '',
    campaign: campaignsData[0],
    priority: 'Medium' as 'Low' | 'Medium' | 'High',
    deadline: '',
    notes: ''
  });


  // Handle task status progression (Simulate drag and drop)
  const handleMoveStatus = (task: Task, nextStatus: Task['status']) => {
    updateTask({ ...task, status: nextStatus });
    if (selectedTask?.id === task.id) {
      setSelectedTask(prev => prev ? { ...prev, status: nextStatus } : null);
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskValues.title.trim()) return;

    const task: Task = {
      id: `task-${Date.now()}`,
      title: newTaskValues.title,
      description: newTaskValues.description,
      campaign: newTaskValues.campaign,
      priority: newTaskValues.priority,
      deadline: newTaskValues.deadline || new Date().toISOString().split('T')[0],
      status: 'Todo',
      checklist: [],
      notes: newTaskValues.notes,
      aiSuggestions: `Gợi ý từ AI: Dự kiến hoàn thành nhiệm vụ này trong 2 giờ. Thử tối ưu hóa tiêu đề từ khóa tìm kiếm để thu hút đối tác.`
    };

    addTask(task);
    setIsAddOpen(false);
    setNewTaskValues({
      title: '',
      description: '',
      campaign: campaignsData[0],
      priority: 'Medium',
      deadline: '',
      notes: ''
    });
  };

  // Toggle checklist item Completion status
  const handleToggleChecklist = (task: Task, itemId: string) => {
    const updatedChecklist = task.checklist.map(item => 
      item.id === itemId ? { ...item, isCompleted: !item.isCompleted } : item
    );
    updateTask({ ...task, checklist: updatedChecklist });
    if (selectedTask?.id === task.id) {
      setSelectedTask(prev => prev ? { ...prev, checklist: updatedChecklist } : null);
    }
  };

  const getPriorityColor = (p: Task['priority']) => {
    if (p === 'High') return 'bg-brand-fuchsia/10 text-brand-fuchsia border border-brand-fuchsia/20';
    if (p === 'Medium') return 'bg-brand-violet/10 text-brand-violet border border-brand-violet/20';
    return 'bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20';
  };

  const kanbanColumns: { id: Task['status'], label: string, color: string }[] = [
    { id: 'Todo', label: 'Cần làm (Todo)', color: 'border-t-gray-500' },
    { id: 'Doing', label: 'Đang làm (Doing)', color: 'border-t-brand-cyan' },
    { id: 'Review', label: 'Duyệt (Review)', color: 'border-t-brand-violet' },
    { id: 'Done', label: 'Hoàn thành (Done)', color: 'border-t-emerald-500' }
  ];

  return (
    <div className="flex flex-col gap-6">
      
      {/* View controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-brand-card border border-brand-border p-4 rounded-2xl">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveView('kanban')}
            className={`py-2 px-4 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
              activeView === 'kanban' 
                ? 'bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Bảng Kanban
          </button>
          <button
            onClick={() => setActiveView('list')}
            className={`py-2 px-4 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
              activeView === 'list' 
                ? 'bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Dạng danh sách
          </button>
        </div>

        {/* Action triggers */}
        <button
          onClick={() => setIsAddOpen(true)}
          className="w-full sm:w-auto px-4 py-2.5 bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 hover:shadow-lg transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Thêm nhiệm vụ mới
        </button>
      </div>

      {/* View contents: Kanban Grid */}
      {activeView === 'kanban' ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
          {kanbanColumns.map(col => {
            const columnTasks = tasks.filter(t => t.status === col.id);
            return (
              <div
                key={col.id}
                className={`bg-brand-card/90 border border-brand-border border-t-4 ${col.color} rounded-2xl p-4 flex flex-col gap-4 min-h-[400px]`}
              >
                {/* Column header */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">{col.label}</span>
                  <span className="text-[10px] text-gray-500 font-bold bg-white/5 px-2 py-0.5 rounded-full">
                    {columnTasks.length}
                  </span>
                </div>

                {/* Tasks inside column */}
                <div className="flex flex-col gap-3">
                  {columnTasks.map(task => {
                    const completedCheck = task.checklist.filter(c => c.isCompleted).length;
                    const totalCheck = task.checklist.length;
                    
                    return (
                      <div
                        key={task.id}
                        onClick={() => setSelectedTask(task)}
                        className="bg-brand-bg/60 border border-brand-border hover:border-brand-violet/40 p-4 rounded-xl flex flex-col gap-3 transition-colors cursor-pointer group"
                      >
                        {/* Task metadata */}
                        <div className="flex items-center justify-between">
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                          </span>
                          <span className="text-[9px] text-gray-500 font-semibold">{task.deadline}</span>
                        </div>

                        {/* Title and Short desc */}
                        <div className="flex flex-col gap-1">
                          <h4 className="text-xs font-bold text-white group-hover:text-brand-cyan transition-colors leading-snug">
                            {task.title}
                          </h4>
                          <span className="text-[10px] text-brand-fuchsia font-medium truncate">
                            {task.campaign}
                          </span>
                        </div>

                        {/* Checklist progress bar */}
                        {totalCheck > 0 && (
                          <div className="flex items-center justify-between text-[10px] text-gray-500">
                            <span className="flex items-center gap-1"><CheckSquare className="w-3.5 h-3.5" />{completedCheck}/{totalCheck}</span>
                            <div className="w-20 h-1 bg-white/5 rounded-full overflow-hidden border border-white/5 ml-2">
                              <div className="h-full bg-brand-cyan rounded-full" style={{ width: `${(completedCheck / totalCheck) * 100}%` }} />
                            </div>
                          </div>
                        )}

                        {/* Quick status progression buttons inside card */}
                        <div className="flex justify-end gap-1.5 border-t border-brand-border/40 pt-2.5 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {col.id !== 'Done' && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                const flow: Task['status'][] = ['Todo', 'Doing', 'Review', 'Done'];
                                const next = flow[flow.indexOf(col.id) + 1];
                                handleMoveStatus(task, next);
                              }}
                              className="text-[9px] text-brand-cyan bg-brand-cyan/15 px-2 py-1 rounded-md flex items-center gap-0.5 hover:bg-brand-cyan hover:text-brand-bg transition-all"
                            >
                              <span>Chuyển</span>
                              <MoveRight className="w-2.5 h-2.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  {columnTasks.length === 0 && (
                    <div className="text-center py-10 text-[11px] text-gray-600 italic">
                      Không có nhiệm vụ
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View contents */
        <div className="bg-brand-card border border-brand-border rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-brand-border bg-white/2 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                  <th className="py-4 px-5">Nhiệm vụ</th>
                  <th className="py-4 px-5">Chiến dịch</th>
                  <th className="py-4 px-5">Mức ưu tiên</th>
                  <th className="py-4 px-5">Hạn chót</th>
                  <th className="py-4 px-5">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="text-xs text-gray-300 divide-y divide-brand-border/60">
                {tasks.map(task => (
                  <tr
                    key={task.id}
                    onClick={() => setSelectedTask(task)}
                    className="hover:bg-white/1 cursor-pointer"
                  >
                    <td className="py-4 px-5 font-bold text-white">{task.title}</td>
                    <td className="py-4 px-5 text-brand-fuchsia font-semibold">{task.campaign}</td>
                    <td className="py-4 px-5">
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-md ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-gray-400 font-medium">{task.deadline}</td>
                    <td className="py-4 px-5">
                      <select
                        value={task.status}
                        onChange={(e) => {
                          e.stopPropagation();
                          handleMoveStatus(task, e.target.value as any);
                        }}
                        className="bg-brand-bg border border-white/10 rounded-lg px-2 py-1 text-[11px] focus:outline-none cursor-pointer text-white"
                      >
                        <option value="Todo">Todo</option>
                        <option value="Doing">Doing</option>
                        <option value="Review">Review</option>
                        <option value="Done">Done</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Task detail Drawer overlay */}
      {selectedTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <div onClick={() => setSelectedTask(null)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          
          <div className="relative w-full max-w-md bg-brand-bg border-l border-brand-border h-full flex flex-col z-10 animate-slide-in shadow-2xl">
            {/* Header */}
            <div className="p-6 border-b border-brand-border flex items-center justify-between">
              <span className="text-[10px] text-brand-fuchsia font-semibold uppercase">{selectedTask.campaign}</span>
              <button
                onClick={() => setSelectedTask(null)}
                className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
              <div className="flex flex-col gap-2">
                <h3 className="text-base font-bold text-white leading-tight">{selectedTask.title}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-md ${getPriorityColor(selectedTask.priority)}`}>
                    {selectedTask.priority}
                  </span>
                  <span className="text-[10px] text-gray-500 font-semibold flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    Hạn chót: {selectedTask.deadline}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="flex flex-col gap-2 text-xs">
                <span className="text-[10px] text-gray-500 font-bold uppercase">Mô tả chi tiết</span>
                <p className="text-gray-300 leading-relaxed bg-brand-card border border-brand-border p-4 rounded-xl">
                  {selectedTask.description || 'Không có mô tả chi tiết.'}
                </p>
              </div>

              {/* Checklist adding & editing */}
              <div className="flex flex-col gap-3">
                <span className="text-[10px] text-gray-500 font-bold uppercase">Danh mục kiểm tra (Checklist)</span>
                
                {selectedTask.checklist && selectedTask.checklist.length > 0 ? (
                  <div className="flex flex-col gap-2">
                    {selectedTask.checklist.map(item => (
                      <button
                        key={item.id}
                        onClick={() => handleToggleChecklist(selectedTask, item.id)}
                        className="text-left w-full p-3 bg-brand-card/50 border border-brand-border rounded-xl flex items-center gap-3 hover:border-brand-violet/20 transition-all cursor-pointer text-xs"
                      >
                        <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                          item.isCompleted 
                            ? 'bg-brand-cyan border-brand-cyan text-brand-bg' 
                            : 'border-white/20'
                        }`}>
                          {item.isCompleted && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className={`leading-tight ${item.isCompleted ? 'line-through text-gray-500' : 'text-gray-300'}`}>
                          {item.text}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-[11px] text-gray-600 italic">Không có checklist.</div>
                )}
              </div>

              {/* AI suggestion panel */}
              {selectedTask.aiSuggestions && (
                <div className="bg-brand-violet/10 border border-brand-violet/20 p-4 rounded-xl flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-xs text-brand-violet font-bold uppercase">
                    <Bot className="w-4 h-4" />
                    <span>Trợ lý AI phân tích</span>
                  </div>
                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    {selectedTask.aiSuggestions}
                  </p>
                </div>
              )}

              {/* Notes */}
              {selectedTask.notes && (
                <div className="flex flex-col gap-1.5 text-xs">
                  <span className="text-[10px] text-gray-500 font-bold uppercase">Ghi chú cá nhân</span>
                  <p className="text-gray-400 italic">"{selectedTask.notes}"</p>
                </div>
              )}
            </div>

            {/* Footer triggers */}
            <div className="p-4 border-t border-brand-border flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  deleteTask(selectedTask.id);
                  setSelectedTask(null);
                }}
                className="px-4 py-2 border border-brand-fuchsia/20 hover:border-brand-fuchsia/50 rounded-xl text-xs font-bold text-brand-fuchsia"
              >
                Xóa nhiệm vụ
              </button>
              
              <div className="flex items-center gap-2">
                <select
                  value={selectedTask.status}
                  onChange={(e) => handleMoveStatus(selectedTask, e.target.value as any)}
                  className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                >
                  <option value="Todo">Todo</option>
                  <option value="Doing">Doing</option>
                  <option value="Review">Review</option>
                  <option value="Done">Done</option>
                </select>
                <button
                  onClick={() => setSelectedTask(null)}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-white hover:bg-white/10"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Task Modal overlay */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setIsAddOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          
          <div className="relative w-full max-w-md bg-brand-bg border border-brand-border rounded-3xl overflow-hidden shadow-2xl flex flex-col z-10">
            {/* Header */}
            <div className="p-5 border-b border-brand-border flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">Thêm nhiệm vụ kế hoạch mới</h3>
              <button onClick={() => setIsAddOpen(false)} className="p-1 text-gray-500 hover:text-white">
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleAddSubmit} className="p-5 space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-gray-500 font-bold uppercase">Tiêu đề nhiệm vụ *</label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Lên ý tưởng TikTok mới"
                  value={newTaskValues.title}
                  onChange={e => setNewTaskValues({ ...newTaskValues, title: e.target.value })}
                  className="bg-brand-card border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-brand-violet/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 font-bold uppercase">Mức độ ưu tiên</label>
                  <select
                    value={newTaskValues.priority}
                    onChange={e => setNewTaskValues({ ...newTaskValues, priority: e.target.value as any })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-gray-300 focus:outline-none cursor-pointer"
                  >
                    <option value="Low">Thấp (Low)</option>
                    <option value="Medium">Trung (Medium)</option>
                    <option value="High">Cao (High)</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 font-bold uppercase">Hạn chót</label>
                  <input
                    type="date"
                    value={newTaskValues.deadline}
                    onChange={e => setNewTaskValues({ ...newTaskValues, deadline: e.target.value })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-gray-500 font-bold uppercase">Chiến dịch (Campaign)</label>
                <select
                  value={newTaskValues.campaign}
                  onChange={e => setNewTaskValues({ ...newTaskValues, campaign: e.target.value })}
                  className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-gray-300 focus:outline-none cursor-pointer"
                >
                  {campaignsData.map((c, idx) => (
                    <option key={idx} value={c} className="bg-brand-card text-white">{c}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-gray-500 font-bold uppercase">Mô tả công việc</label>
                <textarea
                  rows={2}
                  placeholder="Viết mô tả ngắn..."
                  value={newTaskValues.description}
                  onChange={e => setNewTaskValues({ ...newTaskValues, description: e.target.value })}
                  className="bg-brand-card border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 border-t border-brand-border pt-4 mt-2">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 border border-white/10 rounded-xl text-xs font-bold text-gray-400 hover:text-white"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white font-bold text-xs rounded-xl hover:shadow-lg"
                >
                  Tạo nhiệm vụ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default WorkPlanner;
