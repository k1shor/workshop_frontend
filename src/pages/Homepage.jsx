
import React, { useEffect, useState } from 'react'

const Homepage = () => {

  let [tasks, setTasks] = useState([])
  let [success, setSuccess] = useState(false)
  let [taskName, setTaskName] = useState('')

  useEffect(() => {
    fetch(`https://workshop-backend-72zt.onrender.com/tasks`)
      .then(response => response.json())
      .then(data => setTasks(data.tasks))
      .finally(() => setSuccess(false))
  }, [success])

  const handleUpdate = id => (e) => {
    e.preventDefault()
    fetch(`https://workshop-backend-72zt.onrender.com/update/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ status: "COMPLETED" })
    })
      .then(response => response.json())
      .then(data => {
        if (data.error) {
          alert(data.error)
        }
        else {
          alert("Task Updated")
          setSuccess(true)
        }
      })
  }

  const handleDelete = id => (e) => {
    e.preventDefault()
    fetch(`https://workshop-backend-72zt.onrender.com/delete/${id}`, {
      method: "DELETE"
    })
      .then(response => response.json())
      .then(data => {
        if (data.error) {
          alert(data.error)
        }
        else {
          alert("Task Deleted")
          setSuccess(true)
        }
      })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    fetch(`https://workshop-backend-72zt.onrender.com/addtask`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title: taskName })
    })
      .then(response => response.json())
      .then(data => {
        if (data.error) {
          alert(data.error)
        }
        else {
          alert("Task Created")
          setSuccess(true)
          setTaskName('')
        }
      })
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-3xl">

        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-2xl text-white shadow-lg shadow-blue-200">
            ✓
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
            My Task Manager
          </h1>

          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Organize your work and get things done.
          </p>
        </div>

        {/* Add Task Form */}
        <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

          <h2 className="mb-4 text-lg font-semibold text-slate-800">
            Add New Task
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">

            <input
              type="text"
              placeholder="Enter task title..."
              value={taskName}
              onChange={e => setTaskName(e.target.value)}
              className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />

            <button
              type="submit"
              disabled={!taskName.trim()}
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:bg-blue-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              + Add Task
            </button>

          </form>
        </div>

        {/* Task List Header */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">
            Your Tasks
          </h2>

          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            {tasks.length} Tasks
          </span>
        </div>

        {/* Task List */}
        <div className="space-y-4">

          {tasks.length > 0 ? (

            tasks.map((task) => (

              <div
                key={task._id}
                className="group flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >

                <div className="flex min-w-0 items-start gap-4">

                  <div className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    task.status === 'COMPLETED'
                      ? 'bg-green-100 text-green-600'
                      : 'bg-blue-100 text-blue-600'
                  }`}>
                    {task.status === 'COMPLETED' ? '✓' : '○'}
                  </div>

                  <div className="min-w-0">
                    <h3 className={`break-words text-base font-semibold ${
                      task.status === 'COMPLETED'
                        ? 'text-slate-400 line-through'
                        : 'text-slate-800'
                    }`}>
                      {task.title}
                    </h3>

                    <span className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      task.status === 'COMPLETED'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {task.status}
                    </span>
                  </div>

                </div>

                <div className="flex shrink-0 gap-2">

                  {task.status !== 'COMPLETED' && (
                    <button
                      onClick={handleUpdate(task._id)}
                      className="flex-1 rounded-lg bg-green-50 px-4 py-2.5 text-sm font-semibold text-green-700 transition hover:bg-green-600 hover:text-white sm:flex-none"
                    >
                      ✓ Complete
                    </button>
                  )}

                  <button
                    onClick={handleDelete(task._id)}
                    className="flex-1 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-600 hover:text-white sm:flex-none"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))

          ) : (

            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">

              <div className="mb-4 text-4xl text-slate-300">
                ☰
              </div>

              <h3 className="text-lg font-semibold text-slate-700">
                No tasks yet!
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Add your first task using the form above.
              </p>

            </div>

          )}

        </div>

        {/* Footer */}
        <div className="mt-10 text-center text-xs text-slate-400">
          Stay focused. One task at a time.
        </div>

      </div>
    </div>
  )
}

export default Homepage
