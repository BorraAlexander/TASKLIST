export const AddTask = ({ taskList, setTaskList, task, setTask }) => {
  //
  const handleTask = (e) => {
    e.preventDefault();

    //
    if (task.id) {
      const date = new Date();
      const updatedTaskList = taskList.map((todo) =>
        todo.id === task.id
          ? {
              id: task.id,
              name: task.name,
              time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`,
            }
          : todo
      );
      setTaskList(updatedTaskList);
      setTask({});
    }
    //
    else {
      const date = new Date();
      const newTask = {
        id: date.getTime(),
        name: e.target.task.value,
        time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`,
      };
      setTaskList([...taskList, newTask]);
      setTask({});
    }
  };
  //
  return (
    <section className="addTask">
      <form onSubmit={handleTask}>
        <input
          type="text"
          name="task"
          value={task.name || ""}
          autoCapitalize="off"
          maxLength={25}
          placeholder="Add Your Task"
          onChange={(e) => setTask({ ...task, name: e.target.value })}
        />
        <button type="submit">{task.id ? "Update Task" : "Add Task"}</button>
      </form>
    </section>
  );
};
