export type TaskStatus = "todo" | "in-progress" | "done";
export interface Task {
    id: number;
    title: string;
    status: TaskStatus;
}
export declare function Advance(task: Task): Task;
export declare function addTask(tasks: Task[], title: string, status?: TaskStatus): Task[];
export declare function completeTask(tasks: Task[], id: number): Task[];
export declare function filterByStatus(tasks: Task[], status: TaskStatus): Task[];
export declare function advanceTask(task: Task[], id: number): Task[];
export declare function deleteTask(task: Task[], id: number): Task[];
//# sourceMappingURL=model.d.ts.map