import { useEffect, useState } from "react";

export default function CreateTaskModal({
  onClose,
  listTasks,
  setTasks,
  isEditMode,
  selectedTask,
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (isEditMode && selectedTask) {
      setTitle(selectedTask.title);
      setDescription(selectedTask.description);
      return;
    }

    setTitle("");
    setDescription("");
  }, [isEditMode, selectedTask]);

  const handleSubmitTask = () => {
    if (!title.trim() || !description.trim()) {
      return;
    }

    if (isEditMode && selectedTask) {
      const updatedTasks = listTasks.map((task) =>
        task.id === selectedTask.id
          ? {
              ...task,
              title: title.trim(),
              description: description.trim(),
            }
          : task,
      );

      setTasks(updatedTasks);
      onClose();
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      completed: false,
    };

    setTasks([...listTasks, newTask]);
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 bg-opacity-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-xl font-semibold mb-4">
          {isEditMode ? "Edit Task" : "Create New Task"}
        </h2>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          placeholder="Task Title"
          className="w-full mb-4 px-3 py-2 border border-gray-300 rounded"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Task Description"
          className="w-full mb-4 px-3 py-2 border border-gray-300 rounded"
        ></textarea>
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 cursor-pointer text-gray-700 rounded hover:bg-gray-300 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmitTask}
            className="px-4 py-2 cursor-pointer bg-green-500 text-white rounded hover:bg-green-600 transition"
          >
            {isEditMode ? "Save" : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
}
