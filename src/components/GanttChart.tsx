import React, { useEffect, useRef } from 'react';
// @ts-ignore
import Gantt from 'frappe-gantt';
// import 'frappe-gantt/dist/frappe-gantt.css';


import "../frappe-gantt.css";

export interface Task {
    id: string;
    name: string;
    start: string;
    end: string;
    progress: number;
    dependencies: string;
    custom_class?: string;
}

interface GanttChartProps {
    tasks: Task[];
    onDateChange: (task: Task, start: Date, end: Date) => void;
    onProgressChange: (task: Task, progress: number) => void;
    viewMode: string;
}

const GanttChart: React.FC<GanttChartProps> = ({ tasks, onDateChange, onProgressChange, viewMode }) => {
    const ganttRef = useRef<HTMLDivElement>(null);
    const ganttInstance = useRef<any>(null);

    useEffect(() => {
        if (ganttRef.current && tasks.length > 0) {
            // If instance exists, we might want to refresh, but for simplicity and to ensure options update, 
            // we can clear and re-render or just use refresh if structure allows.
            // Frappe Gantt's refresh method updates tasks.

            if (ganttInstance.current) {
                ganttInstance.current.refresh(tasks);
                // Also need to update view mode if it changed, handled in another effect or here?
                // But if we want to update callbacks, we might need to re-instantiate.
                // For this MVP, let's try re-instantiating if it's robust enough, or just refresh.
                // Re-instantiating is safer for callbacks.
                ganttInstance.current = new Gantt(ganttRef.current, tasks, {
                    on_date_change: (task: any, start: Date, end: Date) => {
                        onDateChange(task, start, end);
                    },
                    on_progress_change: (task: any, progress: number) => {
                        onProgressChange(task, progress);
                    },
                    view_mode: viewMode,
                    language: 'en',
                });
            } else {
                ganttInstance.current = new Gantt(ganttRef.current, tasks, {
                    on_date_change: (task: any, start: Date, end: Date) => {
                        onDateChange(task, start, end);
                    },
                    on_progress_change: (task: any, progress: number) => {
                        onProgressChange(task, progress);
                    },
                    view_mode: viewMode,
                    language: 'en',
                });
            }
        }
    }, [tasks, viewMode, onDateChange, onProgressChange]);

    return (
        <div className="gantt-container overflow-x-auto bg-white p-4 rounded-lg shadow">
            <svg ref={ganttRef as any} className="w-full"></svg>
        </div>
    );
};

export default GanttChart;
