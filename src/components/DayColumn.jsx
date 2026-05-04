import TaskCard from './TaskCard'

function DayColumn({ day, tasks, toggleTaskStatus, deleteTask }) {
  const tasksByDay = tasks.filter(task => task.day === day)

  return (
    <section className="day-column">
      <div className="day-header">
        <h2>{day}</h2>
        <span>{tasksByDay.length}</span>
      </div>

      {tasksByDay.length === 0 ? (
        <p className="empty-state">
          Nenhuma tarefa para este dia
        </p>
      ) : (
        <div className="tasks-list">
          {tasksByDay.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              toggleTaskStatus={toggleTaskStatus}
              deleteTask={deleteTask}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default DayColumn