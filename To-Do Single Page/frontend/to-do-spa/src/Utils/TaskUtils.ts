import type { Task } from '../Types/Types';

export const priorityOrder = {
    High: 3,
    Medium: 2,
    Low: 1
};

export const sortTasks = (tasks: Task[]) => {
    return [...tasks].sort((a, b) => {
        const dateA = new Date(`${a.deadline} ${a.deadline_time}`);
        const dateB = new Date(`${b.deadline} ${b.deadline_time}`);

        if (dateA.getTime() !== dateB.getTime()) {
        return dateA.getTime() - dateB.getTime();
        }

        return priorityOrder[b.priority] - priorityOrder[a.priority];
    });
};

export const calculateStatus = (deadline: string, deadline_time: string): Task["status"] => {

    const currentTime = new Date();
    const taskDeadline = new Date(deadline + " " + deadline_time);

    if (taskDeadline < currentTime) {
      return "Expired";
    }

    return "In Progress";
  };