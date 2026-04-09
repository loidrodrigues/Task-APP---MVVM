import CreateTaskModal from "@/components/mycomponents/CreateTaskModal";
import { useState } from "react";

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Complete project report",
      description: "Deadline: 2023-06-30",
      completed: false,
    },
    {
      id: 2,
      title: "Team meeting",
      description: "Date: 2023-07-01",
      completed: true,
    },
    {
      id: 3,
      title: "Client presentation",
      description: "Date: 2023-07-05",
      completed: false,
    },
  ]);

  const handleOpenModal = (e) => {
    e.preventDefault();
    setIsEditMode(false);
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditMode(false);
    setSelectedTask(null);
  };

  const handleDeleteTask = (taskId) => {
    const updatedTaks = tasks.filter((task) => task.id !== taskId);
    setTasks(updatedTaks);
  };

  const handleEditTask = (taskId) => {
    const taskToEdit = tasks.find((task) => task.id === taskId);
    setSelectedTask(taskToEdit || null);
    setIsEditMode(true);
    setIsModalOpen(true);
  };

  return (
    <div className="mt-10">
      <div className="mx-auto max-w-6xl">
        <section className="overflow-hidden  p-6  backdrop-blur sm:p-8">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex w-fit  border-emerald-200  px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
                  Productivity Hub
                </span>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                  Welcome to the Dashboard!
                </h1>
                <p className="mt-3 text-base leading-7 text-slate-600 sm:text-lg">
                  This is your dashboard where you can manage your tasks and
                  stay organized.
                </p>
              </div>

              <div className="  border-slate-200 px-5 py-4shadow-lg">
                <p className="text-xs tracking-[0.22em] text-slate-400">
                  Focus Status
                </p>
                <p className="mt-2 text-md font-semibold">
                  {tasks.filter((task) => !task.completed).length} active tasks
                </p>
              </div>
            </div>

            <div>
              <form className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="text"
                  placeholder="Search tasks"
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-700 shadow-sm transition focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-100"
                />
                <button
                  onClick={handleOpenModal}
                  className="h-12 rounded-2xl bg-emerald-600 px-5 text-xl font-semibold text-white shadow-[0_12px_24px_rgba(22,163,74,0.28)] transition hover:bg-emerald-700 cursor-pointer"
                >
                  +
                </button>
              </form>
            </div>

            <div className="grid gap-4">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="group rounded-[18px] border border-slate-200/80 bg-white p-5 shadow-[0_16px_40px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_48px_rgba(15,23,42,0.10)]"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex items-start gap-4">
                      <div
                        className={`mt-1 h-1.5 w-1.5 rounded-full ring-8 ${
                          task.completed
                            ? "bg-slate-400 ring-slate-100"
                            : "bg-emerald-500 ring-emerald-100"
                        }`}
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h2 className="text-base font-semibold text-slate-900">
                            {task.title}
                          </h2>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              task.completed
                                ? "bg-slate-100 text-slate-600"
                                : "bg-emerald-100 text-emerald-700"
                            }`}
                          >
                            {task.completed ? "Completed" : "In progress"}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-slate-500">
                          {task.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                      <button
                        className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                          task.completed
                            ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                            : "bg-slate-950 text-white hover:bg-slate-800 cursor-pointer"
                        }`}
                        disabled={task.completed}
                      >
                        {task.completed ? "Completed" : "Mark as Completed"}
                      </button>
                      <button
                        onClick={() => handleDeleteTask(task.id)}
                        className="rounded-xl bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100 cursor-pointer"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => handleEditTask(task.id)}
                        className="rounded-xl bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700 transition hover:bg-sky-100 cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {isModalOpen && (
          <CreateTaskModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            listTasks={tasks}
            setTasks={setTasks}
            isEditMode={isEditMode}
            setIsEditMode={setIsEditMode}
            selectedTask={selectedTask}
          />
        )}
      </div>
    </div>
  );
}
