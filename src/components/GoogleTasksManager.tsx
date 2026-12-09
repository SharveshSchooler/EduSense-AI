import React, { useState, useEffect } from "react";
import { User } from "firebase/auth";
import { googleSignIn, initAuth, logout } from "../services/firebaseAuth";
import {
  GoogleTask,
  GoogleTaskList,
  fetchTaskLists,
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
  createTaskList,
} from "../services/googleTasksService";
import {
  CheckSquare,
  Plus,
  Trash2,
  ListTodo,
  RefreshCw,
  LogOut,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Clock,
  Sparkles,
  Search,
} from "lucide-react";

export const GoogleTasksManager: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [needsAuth, setNeedsAuth] = useState<boolean>(false);
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);

  const [taskLists, setTaskLists] = useState<GoogleTaskList[]>([]);
  const [selectedListId, setSelectedListId] = useState<string>("@default");
  const [tasks, setTasks] = useState<GoogleTask[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // New Task form state
  const [newTaskTitle, setNewTaskTitle] = useState<string>("");
  const [newTaskNotes, setNewTaskNotes] = useState<string>("");
  const [newTaskDue, setNewTaskDue] = useState<string>("");
  const [creating, setCreating] = useState<boolean>(false);

  // New List modal state
  const [showNewListModal, setShowNewListModal] = useState<boolean>(false);
  const [newListName, setNewListName] = useState<string>("");

  // Search filter
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Confirmation modal for destructive action (Delete)
  const [deleteConfirmation, setDeleteConfirmation] = useState<{
    show: boolean;
    taskId: string | null;
    taskTitle: string;
  }>({
    show: false,
    taskId: null,
    taskTitle: "",
  });

  useEffect(() => {
    const unsubscribe = initAuth(
      (u, token) => {
        setUser(u);
        setAccessToken(token);
        setNeedsAuth(false);
      },
      () => {
        setUser(null);
        setAccessToken(null);
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  // Load task lists and tasks when authenticated
  useEffect(() => {
    if (accessToken) {
      loadTaskListsAndTasks(accessToken, selectedListId);
    }
  }, [accessToken, selectedListId]);

  const loadTaskListsAndTasks = async (token: string, listId: string) => {
    setLoading(true);
    setError(null);
    try {
      const lists = await fetchTaskLists(token);
      setTaskLists(lists);

      const items = await fetchTasks(token, listId);
      setTasks(items);
    } catch (err: any) {
      setError(err.message || "Failed to load Google Tasks");
      if (err.message?.includes("401") || err.message?.includes("Unauthenticated")) {
        setNeedsAuth(true);
        setAccessToken(null);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setError(null);
    try {
      const res = await googleSignIn();
      if (res) {
        setUser(res.user);
        setAccessToken(res.accessToken);
        setNeedsAuth(false);
      }
    } catch (err: any) {
      if (
        err?.code === "auth/popup-closed-by-user" ||
        err?.message?.includes("auth/popup-closed-by-user")
      ) {
        return;
      }
      setError(err.message || "Failed to sign in with Google.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setAccessToken(null);
    setNeedsAuth(true);
    setTasks([]);
    setTaskLists([]);
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken || !newTaskTitle.trim()) return;

    setCreating(true);
    setError(null);
    try {
      let formattedDue: string | undefined = undefined;
      if (newTaskDue) {
        formattedDue = new Date(newTaskDue).toISOString();
      }

      const created = await createTask(accessToken, selectedListId, {
        title: newTaskTitle.trim(),
        notes: newTaskNotes.trim() || undefined,
        due: formattedDue,
      });

      setTasks((prev) => [created, ...prev]);
      setNewTaskTitle("");
      setNewTaskNotes("");
      setNewTaskDue("");
    } catch (err: any) {
      setError(err.message || "Failed to create task");
    } finally {
      setCreating(false);
    }
  };

  const handleToggleTaskStatus = async (task: GoogleTask) => {
    if (!accessToken) return;
    const newStatus = task.status === "completed" ? "needsAction" : "completed";

    // Optimistic UI update
    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, status: newStatus } : t))
    );

    try {
      await updateTask(accessToken, selectedListId, task.id, {
        status: newStatus,
      });
    } catch (err: any) {
      // Rollback on error
      setTasks((prev) =>
        prev.map((t) => (t.id === task.id ? { ...t, status: task.status } : t))
      );
      setError(err.message || "Failed to update task status");
    }
  };

  const promptDeleteTask = (task: GoogleTask) => {
    setDeleteConfirmation({
      show: true,
      taskId: task.id,
      taskTitle: task.title,
    });
  };

  const confirmDeleteTask = async () => {
    if (!accessToken || !deleteConfirmation.taskId) return;
    const idToDelete = deleteConfirmation.taskId;

    setDeleteConfirmation({ show: false, taskId: null, taskTitle: "" });
    
    // Optimistic UI deletion
    setTasks((prev) => prev.filter((t) => t.id !== idToDelete));

    try {
      await deleteTask(accessToken, selectedListId, idToDelete);
    } catch (err: any) {
      // Reload on failure
      loadTaskListsAndTasks(accessToken, selectedListId);
      setError(err.message || "Failed to delete task");
    }
  };

  const handleCreateList = async () => {
    if (!accessToken || !newListName.trim()) return;
    try {
      const newList = await createTaskList(accessToken, newListName.trim());
      setTaskLists((prev) => [...prev, newList]);
      setSelectedListId(newList.id);
      setNewListName("");
      setShowNewListModal(false);
    } catch (err: any) {
      setError(err.message || "Failed to create task list");
    }
  };

  const filteredTasks = tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.notes && t.notes.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100 py-8 px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Banner Header */}
        <div className="p-6 rounded-3xl bg-slate-900 dark:bg-slate-900 text-white border border-slate-800 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-md shrink-0">
              <CheckSquare className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Google Tasks Study Organizer
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 font-medium mt-0.5">
                Sync homework, assignment deadlines, and exam revision items directly with your Google Account
              </p>
            </div>
          </div>

          {user && (
            <div className="flex items-center space-x-3 self-end sm:self-center shrink-0">
              <div className="flex items-center space-x-2 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || "User"} className="w-6 h-6 rounded-full" />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-indigo-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {user.email?.charAt(0).toUpperCase()}
                  </div>
                )}
                <span className="text-xs font-bold text-slate-200 hidden md:inline">
                  {user.displayName || user.email}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition cursor-pointer"
                title="Sign out of Google"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Error Notification */}
        {error && (
          <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs font-semibold flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
            <button onClick={() => setError(null)} className="text-xs underline font-bold cursor-pointer">
              Dismiss
            </button>
          </div>
        )}

        {/* Auth Gateway Screen if unauthenticated */}
        {needsAuth ? (
          <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_10px_35px_-5px_rgba(0,0,0,0.05)] text-center space-y-6">
            <div className="w-16 h-16 rounded-3xl bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 mx-auto flex items-center justify-center">
              <ListTodo className="w-8 h-8" />
            </div>

            <div className="max-w-md mx-auto space-y-2">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Connect Google Tasks
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Sign in with your Google account to create, organize, and check off study tasks across all your mobile devices and Google Workspace apps.
              </p>
            </div>

            <div className="pt-2 flex justify-center">
              <button
                onClick={handleLogin}
                disabled={isLoggingIn}
                className="gsi-material-button inline-flex items-center justify-center border border-slate-300 dark:border-slate-700 rounded-2xl px-6 py-3.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 shadow-md transition-all cursor-pointer disabled:opacity-50"
              >
                <div className="gsi-material-button-state"></div>
                <div className="gsi-material-button-content-wrapper flex items-center space-x-3">
                  <div className="gsi-material-button-icon shrink-0">
                    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5 block">
                      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                    </svg>
                  </div>
                  <span className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
                    {isLoggingIn ? "Connecting to Google..." : "Sign in with Google"}
                  </span>
                </div>
              </button>
            </div>
          </div>
        ) : (
          /* Main Tasks Dashboard */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Sidebar: Lists & Filters */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_10px_35px_-5px_rgba(0,0,0,0.05)] space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white tracking-tight flex items-center space-x-2">
                    <ListTodo className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>Your Task Lists</span>
                  </h3>
                  <button
                    onClick={() => setShowNewListModal(true)}
                    className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-600 dark:text-indigo-300 transition cursor-pointer"
                    title="Create new list"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-1.5">
                  <button
                    onClick={() => setSelectedListId("@default")}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-between cursor-pointer border ${
                      selectedListId === "@default"
                        ? "bg-indigo-600 text-white border-indigo-500 shadow-xs"
                        : "bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700/80 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span>Default Task List</span>
                    <Sparkles className="w-3.5 h-3.5 opacity-80" />
                  </button>

                  {taskLists
                    .filter((l) => l.id !== "@default")
                    .map((list) => (
                      <button
                        key={list.id}
                        onClick={() => setSelectedListId(list.id)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-between cursor-pointer border ${
                          selectedListId === list.id
                            ? "bg-indigo-600 text-white border-indigo-500 shadow-xs"
                            : "bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700/80 hover:bg-slate-100 dark:hover:bg-slate-800"
                        }`}
                      >
                        <span className="truncate">{list.title}</span>
                      </button>
                    ))}
                </div>
              </div>

              {/* Create Task Box */}
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_10px_35px_-5px_rgba(0,0,0,0.05)] space-y-4">
                <h3 className="text-sm font-black text-slate-900 dark:text-white tracking-tight flex items-center space-x-2">
                  <Plus className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Add New Task</span>
                </h3>

                <form onSubmit={handleCreateTask} className="space-y-3">
                  <div>
                    <input
                      type="text"
                      placeholder="Task Title (e.g. Solve Physics Ch 4 Numerical)"
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-hidden focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <textarea
                      placeholder="Optional notes or instructions..."
                      value={newTaskNotes}
                      onChange={(e) => setNewTaskNotes(e.target.value)}
                      rows={2}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-hidden focus:border-indigo-500 resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                      Due Date (Optional)
                    </label>
                    <input
                      type="date"
                      value={newTaskDue}
                      onChange={(e) => setNewTaskDue(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-hidden focus:border-indigo-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={creating || !newTaskTitle.trim()}
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-extrabold text-xs shadow-sm transition flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    {creating ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Save to Google Tasks</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Right Main Panel: Task List View */}
            <div className="lg:col-span-8 space-y-4">
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_10px_35px_-5px_rgba(0,0,0,0.05)] space-y-6">
                {/* Search & Refresh Toolbar */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search tasks..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-hidden"
                    />
                  </div>

                  <button
                    onClick={() => accessToken && loadTaskListsAndTasks(accessToken, selectedListId)}
                    disabled={loading}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-extrabold transition flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                    <span>Sync</span>
                  </button>
                </div>

                {/* Loading State */}
                {loading && (
                  <div className="py-12 text-center text-slate-500 space-y-3">
                    <RefreshCw className="w-6 h-6 animate-spin mx-auto text-indigo-600 dark:text-indigo-400" />
                    <p className="text-xs font-bold">Fetching Google Tasks...</p>
                  </div>
                )}

                {/* Empty State */}
                {!loading && filteredTasks.length === 0 && (
                  <div className="py-12 text-center text-slate-500 space-y-3">
                    <CheckCircle2 className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-700" />
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-300">No tasks found</p>
                    <p className="text-xs text-slate-400">
                      {searchQuery ? "No items match your search filter." : "You have completed all study tasks in this list!"}
                    </p>
                  </div>
                )}

                {/* Task Items list */}
                {!loading && filteredTasks.length > 0 && (
                  <div className="space-y-3">
                    {filteredTasks.map((task) => {
                      const isCompleted = task.status === "completed";
                      return (
                        <div
                          key={task.id}
                          className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                            isCompleted
                              ? "bg-slate-50/50 dark:bg-slate-800/30 border-slate-200/50 dark:border-slate-800 opacity-65"
                              : "bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700/80 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-600"
                          }`}
                        >
                          <div className="flex items-start space-x-3.5 flex-1 min-w-0">
                            <button
                              onClick={() => handleToggleTaskStatus(task)}
                              className={`mt-0.5 w-5 h-5 rounded-lg border flex items-center justify-center transition cursor-pointer shrink-0 ${
                                isCompleted
                                  ? "bg-emerald-600 border-emerald-600 text-white"
                                  : "border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 hover:border-emerald-500"
                              }`}
                            >
                              {isCompleted && <CheckCircle2 className="w-3.5 h-3.5" />}
                            </button>

                            <div className="space-y-1 min-w-0">
                              <h4
                                className={`text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug break-words ${
                                  isCompleted ? "line-through text-slate-400 dark:text-slate-500" : ""
                                }`}
                              >
                                {task.title}
                              </h4>

                              {task.notes && (
                                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed break-words whitespace-pre-wrap">
                                  {task.notes}
                                </p>
                              )}

                              {task.due && (
                                <div className="flex items-center space-x-1.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 pt-0.5">
                                  <Calendar className="w-3.5 h-3.5" />
                                  <span>
                                    Due: {new Date(task.due).toLocaleDateString(undefined, {
                                      month: "short",
                                      day: "numeric",
                                      year: "numeric",
                                    })}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>

                          <button
                            onClick={() => promptDeleteTask(task)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition cursor-pointer shrink-0"
                            title="Delete Task"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Confirmation Modal for Delete Operation */}
      {deleteConfirmation.show && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 flex items-center justify-center">
              <Trash2 className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-900 dark:text-white">Delete Task from Google Tasks?</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Are you sure you want to delete <strong className="text-slate-900 dark:text-white">"{deleteConfirmation.taskTitle}"</strong>? This will permanently remove it from your Google account.
              </p>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                onClick={() => setDeleteConfirmation({ show: false, taskId: null, taskTitle: "" })}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteTask}
                className="px-4 py-2 rounded-xl text-xs font-black bg-rose-600 hover:bg-rose-700 text-white shadow-xs transition cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New List Creation Modal */}
      {showNewListModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <ListTodo className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-900 dark:text-white">Create Google Task List</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Give your new study list a title (e.g. "Math Revision", "Homework").
              </p>
            </div>

            <input
              type="text"
              placeholder="List Title"
              value={newListName}
              onChange={(e) => setNewListName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-hidden"
            />

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                onClick={() => setShowNewListModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateList}
                disabled={!newListName.trim()}
                className="px-4 py-2 rounded-xl text-xs font-black bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white shadow-xs transition cursor-pointer"
              >
                Create List
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
