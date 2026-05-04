function TaskCard({ task, toggleTaskStatus, deleteTask }) {
  let priorityClass = 'baixa'

  if (task.priority === 'Média') {
    priorityClass = 'media'
  }

  if (task.priority === 'Alta') {
    priorityClass = 'alta'
  }

  return (
    <article className={`task-card ${task.done ? 'done' : ''} priority-${priorityClass}`}>
      <div className="task-top">
        <span className="priority">
          {task.priority}
        </span>

        <button
          className="delete-button"
          onClick={() => deleteTask(task.id)}
        >
          X
        </button>
      </div>

      <h3>{task.title}</h3>

      <button
        className="status-button"
        onClick={() => toggleTaskStatus(task.id)}
      >
        {task.done ? 'Concluída' : 'Pendente'}
      </button>
    </article>
  )
}

export default TaskCard