function Summary({ tasks, filter, setFilter }) {
  const totalTasks = tasks.length
  const doneTasks = tasks.filter(task => task.done).length
  const pendingTasks = totalTasks - doneTasks

  return (
    <section className="summary">
      <h2>Resumo</h2>

      <div className="summary-cards">
        <div>
          <strong>{totalTasks}</strong>
          <span>Total</span>
        </div>

        <div>
          <strong>{doneTasks}</strong>
          <span>Concluídas</span>
        </div>

        <div>
          <strong>{pendingTasks}</strong>
          <span>Pendentes</span>
        </div>
      </div>

      <div className="filters">
        <button
          className={filter === 'Todas' ? 'active' : ''}
          onClick={() => setFilter('Todas')}
        >
          Todas
        </button>

        <button
          className={filter === 'Pendentes' ? 'active' : ''}
          onClick={() => setFilter('Pendentes')}
        >
          Pendentes
        </button>

        <button
          className={filter === 'Concluídas' ? 'active' : ''}
          onClick={() => setFilter('Concluídas')}
        >
          Concluídas
        </button>
      </div>
    </section>
  )
}

export default Summary