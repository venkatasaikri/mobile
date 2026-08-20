'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, LogOut } from 'lucide-react';
import api from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import TaskCard from '../../components/TaskCard';
import TaskForm from '../../components/TaskForm';

export default function Dashboard() {
  const { logout, isLoading: authLoading } = useAuth();
  const queryClient = useQueryClient();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);
  
  // Filters
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ['tasks', statusFilter, priorityFilter, page],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (statusFilter) params.append('status', statusFilter);
      if (priorityFilter) params.append('priority', priorityFilter);
      params.append('page', page.toString());
      params.append('limit', '5'); // smaller limit to show pagination
      const res = await api.get(`/tasks?${params.toString()}`);
      return res.data;
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: (args: { id: string, status: string }) => api.patch(`/tasks/${args.id}`, { status: args.status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/tasks/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    }
  });

  if (authLoading) return null;

  return (
    <div className="page-container animate-fade-in">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>My Tasks</h1>
        <button onClick={logout} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <LogOut size={16} /> Logout
        </button>
      </header>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <select className="input-field" style={{ width: 'auto' }} value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
            <option value="">All Statuses</option>
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>
          
          <select className="input-field" style={{ width: 'auto' }} value={priorityFilter} onChange={(e) => { setPriorityFilter(e.target.value); setPage(1); }}>
            <option value="">All Priorities</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>

        <button onClick={() => { setEditingTask(null); setIsFormOpen(true); }} className="btn-primary">
          <Plus size={20} /> New Task
        </button>
      </div>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--border)' }}>Loading tasks...</div>
      ) : data?.data?.length === 0 ? (
        <div className="glass" style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8' }}>
          <h3>No tasks found</h3>
          <p>Create a new task to get started, or clear your filters.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {data?.data.map((task: any) => (
            <TaskCard 
              key={task._id} 
              task={task} 
              onUpdateStatus={(id, status) => updateStatusMutation.mutate({ id, status })}
              onDelete={(id) => deleteMutation.mutate(id)}
              onEdit={(t) => { setEditingTask(t); setIsFormOpen(true); }}
            />
          ))}
        </div>
      )}

      {/* Pagination controls */}
      {data?.meta?.totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
          <button 
            className="btn-secondary" 
            disabled={page === 1} 
            onClick={() => setPage(p => Math.max(1, p - 1))}
          >
            Previous
          </button>
          <span style={{ display: 'flex', alignItems: 'center' }}>Page {page} of {data.meta.totalPages}</span>
          <button 
            className="btn-secondary" 
            disabled={page === data.meta.totalPages} 
            onClick={() => setPage(p => Math.min(data.meta.totalPages, p + 1))}
          >
            Next
          </button>
        </div>
      )}

      {isFormOpen && (
        <TaskForm 
          task={editingTask} 
          onClose={() => setIsFormOpen(false)} 
        />
      )}
    </div>
  );
}
