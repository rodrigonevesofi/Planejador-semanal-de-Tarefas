import { useState } from 'react'

function TaskForm({ addTask }) {
  const initDay = 'Segunda'
  const initPriority = 'Média'

  const [title, setTitle] = useState('')
  const [day, setDay] = useState(initDay)
  const [priority, setPriority] = useState(initPriority)

  function handleAddTask() {
    if (title.trim() === '') {
      alert('Digite o título da tarefa')
      return
    }

    addTask({
      title: title.trim(),
      day,
      priority
    })

    setTitle('')
    setDay(initDay)
    setPriority(initPriority)
  }

  return (
    <section className="task-form">
      <h2>Nova tarefa</h2>

      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Digite uma tarefa"
      />

      <select value={day} onChange={e => setDay(e.target.value)}>
        <option value="Domingo">Domingo</option>
        <option value="Segunda">Segunda</option>
        <option value="Terça">Terça</option>
        <option value="Quarta">Quarta</option>
        <option value="Quinta">Quinta</option>
        <option value="Sexta">Sexta</option>
        <option value="Sábado">Sábado</option>
      </select>

      <select value={priority} onChange={e => setPriority(e.target.value)}>
        <option value="Baixa">Baixa</option>
        <option value="Média">Média</option>
        <option value="Alta">Alta</option>
      </select>

      <button onClick={handleAddTask}>
        Adicionar Task
      </button>
    </section>
  )
}

export default TaskForm