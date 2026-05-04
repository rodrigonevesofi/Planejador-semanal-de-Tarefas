import { useState } from 'react'
import Header from './components/Header'
import TaskForm from './components/TaskForm'
import WeekBoard from './components/WeekBoard'
import Summary from './components/Summary'
import initialTasks from './data/tasks.json'

const days = [
  'Segunda',
  'Terça',
  'Quarta',
  'Quinta',
  'Sexta',
  'Sábado',
  'Domingo'
]

function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [filter, setFilter] = useState('Todas')

  function addTask(task) {
    const newTask = {
      id: Date.now(),
      title: task.title,
      day: task.day,
      priority: task.priority,
      done: false
    }

    setTasks([...tasks, newTask])
  }

  function deleteTask(taskId) {
    const newTasks = tasks.filter(task => task.id !== taskId)
    setTasks(newTasks)
  }

  function toggleTaskStatus(taskId) {
    const newTasks = tasks.map(task => {
      if (task.id === taskId) {
        return {
          ...task,
          done: !task.done
        }
      }

      return task
    })

    setTasks(newTasks)
  }

  function clearDoneTasks() {
    const newTasks = tasks.filter(task => !task.done)
    setTasks(newTasks)
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Pendentes') {
      return task.done === false
    }

    if (filter === 'Concluídas') {
      return task.done === true
    }

    return true
  })

  return (
    <main className="app">
      <Header clearDoneTasks={clearDoneTasks} />

      <TaskForm addTask={addTask} />

      <Summary
        tasks={tasks}
        filter={filter}
        setFilter={setFilter}
      />

      <WeekBoard
        days={days}
        tasks={filteredTasks}
        toggleTaskStatus={toggleTaskStatus}
        deleteTask={deleteTask}
      />
    </main>
  )
}

export default App