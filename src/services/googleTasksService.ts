export interface GoogleTaskList {
  id: string;
  title: string;
  updated?: string;
  selfLink?: string;
}

export interface GoogleTask {
  id: string;
  title: string;
  notes?: string;
  status: "needsAction" | "completed";
  due?: string;
  completed?: string;
  deleted?: boolean;
  hidden?: boolean;
  updated?: string;
  position?: string;
}

const TASKS_API_BASE = "https://tasks.googleapis.com/tasks/v1";

/**
 * Fetch all task lists for the authenticated user
 */
export async function fetchTaskLists(accessToken: string): Promise<GoogleTaskList[]> {
  const res = await fetch(`${TASKS_API_BASE}/users/@me/lists`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `Failed to fetch task lists (${res.status})`);
  }
  const data = await res.json();
  return data.items || [];
}

/**
 * Create a new task list
 */
export async function createTaskList(accessToken: string, title: string): Promise<GoogleTaskList> {
  const res = await fetch(`${TASKS_API_BASE}/users/@me/lists`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `Failed to create task list (${res.status})`);
  }
  return await res.json();
}

/**
 * Fetch all tasks in a specific task list
 */
export async function fetchTasks(accessToken: string, tasklistId: string = "@default"): Promise<GoogleTask[]> {
  const res = await fetch(`${TASKS_API_BASE}/lists/${tasklistId}/tasks?showCompleted=true&showHidden=true`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `Failed to fetch tasks (${res.status})`);
  }
  const data = await res.json();
  return data.items || [];
}

/**
 * Create a new task in a list
 */
export async function createTask(
  accessToken: string,
  tasklistId: string = "@default",
  taskData: { title: string; notes?: string; due?: string }
): Promise<GoogleTask> {
  const bodyPayload: any = { title: taskData.title };
  if (taskData.notes) bodyPayload.notes = taskData.notes;
  if (taskData.due) bodyPayload.due = taskData.due; // RFC 3339 format (e.g. 2026-08-01T00:00:00.000Z)

  const res = await fetch(`${TASKS_API_BASE}/lists/${tasklistId}/tasks`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bodyPayload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `Failed to create task (${res.status})`);
  }
  return await res.json();
}

/**
 * Update an existing task status or title/notes
 */
export async function updateTask(
  accessToken: string,
  tasklistId: string,
  taskId: string,
  taskData: Partial<GoogleTask>
): Promise<GoogleTask> {
  const res = await fetch(`${TASKS_API_BASE}/lists/${tasklistId}/tasks/${taskId}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(taskData),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `Failed to update task (${res.status})`);
  }
  return await res.json();
}

/**
 * Delete a task
 */
export async function deleteTask(accessToken: string, tasklistId: string, taskId: string): Promise<void> {
  const res = await fetch(`${TASKS_API_BASE}/lists/${tasklistId}/tasks/${taskId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok && res.status !== 204) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `Failed to delete task (${res.status})`);
  }
}
