import PageDefault from "../../templates/PageDefault.jsx"
import SectionDefault from "../../templates/SectionDefault.jsx"

import TaskList from "../../molecules/TaskList.jsx"
import TaskForm from "../../organisms/TaskForm.jsx"

import styleTasks from "./Tasks.module.css"

const Tasks = () => {
    const tasks = [
        {id: 1, text: "lavar roupa", status: true}
    ]

  return (
    <PageDefault>
        <SectionDefault>
            <h1>Gerenciador de Tarefas</h1>
            <TaskForm />
            <TaskList tasks={tasks} style={styleTasks.listTasks} />
        </SectionDefault>
    </PageDefault>
  )
}

export default Tasks