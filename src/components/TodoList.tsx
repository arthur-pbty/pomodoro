import React, { useState } from 'react';
import { Plus, Check, Trash2, ListTodo, Sparkles } from 'lucide-react';
import { Todo, Priority } from '../types';

interface TodoListProps {
  todos: Todo[];
  completedCount: number;
  activeCount: number;
  onAdd: (text: string, priority: Priority) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onClearCompleted: () => void;
  onIncrementPomodoro: (id: string) => void;
}

export function TodoList({
  todos,
  completedCount,
  activeCount,
  onAdd,
  onToggle,
  onDelete,
  onClearCompleted,
  onIncrementPomodoro,
}: TodoListProps) {
  const [newTodo, setNewTodo] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodo.trim()) {
      onAdd(newTodo, priority);
      setNewTodo('');
    }
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const getPriorityColor = (p: Priority) => {
    switch (p) {
      case 'high': return 'text-red-500 bg-red-50 dark:bg-red-900/30';
      case 'medium': return 'text-amber-500 bg-amber-50 dark:bg-amber-900/30';
      case 'low': return 'text-blue-500 bg-blue-50 dark:bg-blue-900/30';
    }
  };

  const getPriorityLabel = (p: Priority) => {
    switch (p) {
      case 'high': return 'Haute';
      case 'medium': return 'Moyenne';
      case 'low': return 'Basse';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-2">
          <ListTodo className="w-5 h-5 text-rose-500" />
          Tâches
        </h3>
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-full">
            {activeCount} active{activeCount > 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Add todo form */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Ajouter une tâche..."
            className="flex-1 min-w-0 px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-800 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
          />
          <div className="flex gap-2">
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="flex-1 sm:flex-none px-3 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500"
            >
              <option value="high">🔴 Haute</option>
              <option value="medium">🟡 Moyenne</option>
              <option value="low">🔵 Basse</option>
            </select>
            <button
              type="submit"
              className="flex-shrink-0 p-2.5 bg-rose-500 hover:bg-rose-600 text-white rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-rose-500/25"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>
      </form>

      {/* Filter tabs */}
      <div className="flex gap-1 mb-4 p-1 bg-gray-100 dark:bg-gray-700 rounded-lg">
        {(['all', 'active', 'completed'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-1 px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
              filter === f
                ? 'bg-white dark:bg-gray-600 text-gray-800 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            {f === 'all' ? 'Toutes' : f === 'active' ? 'Actives' : 'Terminées'}
          </button>
        ))}
      </div>

      {/* Todo list */}
      <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
        {filteredTodos.length === 0 ? (
          <div className="text-center py-8 text-gray-400 dark:text-gray-500">
            <Sparkles className="w-10 h-10 mx-auto mb-2 opacity-50" />
            <p className="text-sm">
              {filter === 'all' 
                ? 'Aucune tâche pour le moment' 
                : filter === 'active' 
                  ? 'Toutes les tâches sont terminées !' 
                  : 'Aucune tâche terminée'}
            </p>
          </div>
        ) : (
          filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className={`group flex items-center gap-3 p-3 rounded-xl transition-all ${
                todo.completed 
                  ? 'bg-gray-50 dark:bg-gray-700/50' 
                  : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'
              }`}
            >
              <button
                onClick={() => onToggle(todo.id)}
                className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  todo.completed
                    ? 'bg-emerald-500 border-emerald-500 text-white'
                    : 'border-gray-300 dark:border-gray-500 hover:border-emerald-500'
                }`}
              >
                {todo.completed && <Check className="w-4 h-4" />}
              </button>
              
              <div className="flex-1 min-w-0">
                <p className={`text-gray-800 dark:text-white truncate ${
                  todo.completed ? 'line-through text-gray-400 dark:text-gray-500' : ''
                }`}>
                  {todo.text}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${getPriorityColor(todo.priority)}`}>
                    {getPriorityLabel(todo.priority)}
                  </span>
                  {todo.pomodorosSpent > 0 && (
                    <span className="text-xs text-gray-400 dark:text-gray-500">
                      🍅 {todo.pomodorosSpent}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {!todo.completed && (
                  <button
                    onClick={() => onIncrementPomodoro(todo.id)}
                    className="p-1.5 text-gray-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-900/30 transition-all"
                    title="Ajouter un pomodoro"
                  >
                    🍅
                  </button>
                )}
                <button
                  onClick={() => onDelete(todo.id)}
                  className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Clear completed */}
      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="mt-4 w-full py-2 text-sm text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400 transition-colors"
        >
          Supprimer les {completedCount} tâche{completedCount > 1 ? 's' : ''} terminée{completedCount > 1 ? 's' : ''}
        </button>
      )}
    </div>
  );
}
