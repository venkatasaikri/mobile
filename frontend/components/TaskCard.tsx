import { Calendar, MapPin, Paperclip, CheckCircle, Circle, AlertCircle } from 'lucide-react';
import WeatherWidget from './WeatherWidget';

interface Task {
  _id: string;
  title: string;
  description?: string;
  status: string;
  priority: string;
  dueDate?: string;
  location?: string;
  fileUrl?: string;
  createdAt: string;
}

interface TaskCardProps {
  task: Task;
  onUpdateStatus: (id: string, status: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

export default function TaskCard({ task, onUpdateStatus, onDelete, onEdit }: TaskCardProps) {
  const isDone = task.status === 'DONE';

  const priorityColors = {
    LOW: 'var(--success)',
    MEDIUM: 'var(--primary)',
    HIGH: 'var(--danger)',
  };

  return (
    <div className={`glass animate-fade-in ${isDone ? 'done-task' : ''}`} style={{ 
      padding: '1.5rem', 
      position: 'relative',
      opacity: isDone ? 0.6 : 1,
      transition: 'opacity 0.3s'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button 
            onClick={() => onUpdateStatus(task._id, isDone ? 'TODO' : 'DONE')}
            style={{ color: isDone ? 'var(--success)' : 'var(--border)' }}
          >
            {isDone ? <CheckCircle size={24} /> : <Circle size={24} />}
          </button>
          <div>
            <h3 style={{ margin: 0, textDecoration: isDone ? 'line-through' : 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
              {task.title}
              <span style={{ 
                fontSize: '0.7rem', 
                padding: '2px 8px', 
                borderRadius: '12px', 
                background: priorityColors[task.priority as keyof typeof priorityColors],
                color: '#fff',
                textDecoration: 'none'
              }}>
                {task.priority}
              </span>
            </h3>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => onEdit(task)} className="btn-secondary" style={{ padding: '4px 12px', fontSize: '0.8rem' }}>Edit</button>
          <button onClick={() => onDelete(task._id)} className="btn-danger" style={{ padding: '4px 12px', fontSize: '0.8rem' }}>Delete</button>
        </div>
      </div>

      {task.description && (
        <p style={{ color: '#cbd5e1', fontSize: '0.9rem', marginBottom: '1rem', marginLeft: '36px' }}>{task.description}</p>
      )}

      <div style={{ marginLeft: '36px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', color: '#94a3b8', fontSize: '0.85rem' }}>
          {task.dueDate && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Calendar size={14} />
              {new Date(task.dueDate).toLocaleDateString()}
            </div>
          )}
          {task.location && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <MapPin size={14} />
              {task.location}
            </div>
          )}
          {task.fileUrl && (
            <a href={task.fileUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--primary)' }}>
              <Paperclip size={14} />
              Attachment
            </a>
          )}
        </div>
        
        {task.location && <WeatherWidget location={task.location} />}
      </div>
    </div>
  );
}
