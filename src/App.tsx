import { useState } from 'react';
import GanttChart, { Task } from './components/GanttChart';
import { Plus, Trash2, Calendar, BarChart2 } from 'lucide-react';
import { format } from 'date-fns';

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 'Task 1',
      name: 'Design Database',
      start: '2025-12-10',
      end: '2025-12-15',
      progress: 50,
      dependencies: '',
    },
    {
      id: 'Task 2',
      name: 'Develop API',
      start: '2025-12-16',
      end: '2025-12-20',
      progress: 20,
      dependencies: 'Task 1',
    },
    {
      id: 'Task 3',
      name: 'Frontend Implementation',
      start: '2025-12-21',
      end: '2025-12-30',
      progress: 0,
      dependencies: 'Task 2',
    }
  ]);

  const [viewMode, setViewMode] = useState('Day');
  const [newTask, setNewTask] = useState<Partial<Task>>({
    name: '',
    start: format(new Date(), 'yyyy-MM-dd'),
    end: format(new Date(Date.now() + 86400000), 'yyyy-MM-dd'),
    progress: 0,
    dependencies: ''
  });

  const handleDateChange = (task: Task, start: Date, end: Date) => {
    console.log('Date Change:', task.id, start, end);
    setTasks(prevTasks => prevTasks.map(t =>
      t.id === task.id
        ? { ...t, start: format(start, 'yyyy-MM-dd'), end: format(end, 'yyyy-MM-dd') }
        : t
    ));
  };

  const handleProgressChange = (task: Task, progress: number) => {
    console.log('Progress Change:', task.id, progress);
    setTasks(prevTasks => prevTasks.map(t =>
      t.id === task.id ? { ...t, progress } : t
    ));
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.name || !newTask.start || !newTask.end) return;

    const id = `Task ${tasks.length + 1}`;
    const taskToAdd: Task = {
      id,
      name: newTask.name,
      start: newTask.start,
      end: newTask.end,
      progress: newTask.progress || 0,
      dependencies: newTask.dependencies || '',
    };

    setTasks([...tasks, taskToAdd]);
    setNewTask({
      name: '',
      start: format(new Date(), 'yyyy-MM-dd'),
      end: format(new Date(Date.now() + 86400000), 'yyyy-MM-dd'),
      progress: 0,
      dependencies: ''
    });
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
              <BarChart2 className="w-8 h-8 text-blue-600" />
              ReactProjectGanttManager
            </h1>
            <p className="text-gray-500 mt-1">Manage your project timeline effectively</p>
          </div>
          <div className="flex gap-2">
            {['Quarter Day', 'Half Day', 'Day', 'Week', 'Month'].map(mode => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${viewMode === mode
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar / Task List & Form */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5 text-blue-600" />
                Add New Task
              </h2>
              <form onSubmit={addTask} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Task Name</label>
                  <input
                    type="text"
                    value={newTask.name}
                    onChange={e => setNewTask({ ...newTask, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="e.g. Design Phase"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                    <input
                      type="date"
                      value={newTask.start}
                      onChange={e => setNewTask({ ...newTask, start: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                    <input
                      type="date"
                      value={newTask.end}
                      onChange={e => setNewTask({ ...newTask, end: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Dependencies (ID)</label>
                  <input
                    type="text"
                    value={newTask.dependencies}
                    onChange={e => setNewTask({ ...newTask, dependencies: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="e.g. Task 1"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Task
                </button>
              </form>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold mb-4">Tasks List</h2>
              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                {tasks.map(task => (
                  <div key={task.id} className="group p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-all">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-gray-900">{task.name}</h3>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-xs text-gray-500 flex flex-col gap-1">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {task.start} - {task.end}
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                        <div
                          className="bg-blue-600 h-1.5 rounded-full"
                          style={{ width: `${task.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content / Gantt Chart */}
          <div className="lg:col-span-3">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full min-h-[500px]">
              {tasks.length > 0 ? (
                <GanttChart
                  tasks={tasks}
                  viewMode={viewMode}
                  onDateChange={handleDateChange}
                  onProgressChange={handleProgressChange}
                />
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                  <BarChart2 className="w-16 h-16 mb-4 opacity-20" />
                  <p>No tasks available. Add a task to get started.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
