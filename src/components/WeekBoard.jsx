import DayColumn from './DayColumn'

function WeekBoard({ days, tasks, toggleTaskStatus, deleteTask }) {
  return (
    <section className="week-board">
      {days.map(day => (
        <DayColumn
          key={day}
          day={day}
          tasks={tasks}
          toggleTaskStatus={toggleTaskStatus}
          deleteTask={deleteTask}
        />
      ))}
    </section>
  )
}

export default WeekBoard