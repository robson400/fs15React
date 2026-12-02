import styleTaskItem from "./TaskItem.module.css"

const TaskItem = ({ task }) => {
  return (
    <li className={styleTaskItem.itemList}>
        <div className={styleTaskItem.itemList}>
            <input 
                type="checkbox" 
                name={task.text} 
                id={task.id}
                className={styleTaskItem.iptCheck} 
            />
            <label htmlFor={task.id}>{task.text}</label>
        </div>
        <button className={styleTaskItem.btnItem}>Remover</button>
    </li>
  )
}

export default TaskItem