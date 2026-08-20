import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { X } from 'lucide-react';
import api from '../lib/api';
import { useQueryClient } from '@tanstack/react-query';

interface TaskFormProps {
  task?: any;
  onClose: () => void;
}

export default function TaskForm({ task, onClose }: TaskFormProps) {
  const { register, handleSubmit, reset } = useForm();
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (task) {
      reset({
        title: task.title,
        description: task.description,
        priority: task.priority,
        dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
        location: task.location,
      });
    }
  }, [task, reset]);

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const formData = new FormData();
      Object.keys(data).forEach(key => {
        if (data[key]) formData.append(key, data[key]);
      });
      if (file) formData.append('file', file);

      if (task) {
        await api.patch(`/tasks/${task._id}`, data); // For edit, maybe don't support file upload change to keep it simple, or send formData if needed.
      } else {
        await api.post('/tasks', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      onClose();
    } catch (error) {
      console.error(error);
      alert('Failed to save task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
      display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 50,
      padding: '1rem'
    }}>
      <div className="glass animate-fade-in" style={{ width: '100%', maxWidth: '500px', padding: '2rem', position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}>
        <button onClick={onClose} style={{ position: 'absolute', right: '1rem', top: '1rem', color: 'var(--foreground)' }}>
          <X size={24} />
        </button>
        
        <h2 style={{ marginTop: 0, marginBottom: '1.5rem' }}>{task ? 'Edit Task' : 'Create Task'}</h2>
        
        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Title *</label>
            <input {...register('title', { required: true })} className="input-field" placeholder="What needs to be done?" />
          </div>
          
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Description</label>
            <textarea {...register('description')} className="input-field" rows={3} placeholder="Add details..." />
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
              <label>Priority</label>
              <select {...register('priority')} className="input-field">
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>
            <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
              <label>Due Date</label>
              <input type="date" {...register('dueDate')} className="input-field" />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Location (for weather)</label>
            <input {...register('location')} className="input-field" placeholder="e.g. London, New York" />
          </div>

          {!task && (
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Attachment</label>
              <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} className="input-field" style={{ padding: '8px' }} />
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
