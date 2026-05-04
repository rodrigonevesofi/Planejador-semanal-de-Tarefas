function Header({ clearDoneTasks }) {
  return (
    <header className="header">
      <div>
        <h1>Planejador Semanal de Tarefas</h1>
        <p>Organize suas tarefas por dia, prioridade e status.</p>
      </div>

      <button onClick={clearDoneTasks}>
        Limpar concluídas
      </button>
    </header>
  )
}

export default Header