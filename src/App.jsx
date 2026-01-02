import { useState } from "react";
import FilterButton from "./components/FilterButton";
import Form from "./components/Form";
import Todo from "./components/Todo";
import useLocalStorage from "./lib/useLocalStorage";


const FILTER_MAP = {
  All: () => true,
  Active: (task) => !task.completed,
  Completed: (task) => task.completed
}

const FILTER_NAMES = Object.keys(FILTER_MAP);

function App() {

  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [completedAll, setCompletedAll] = useState(false);
  const [filter, setFilter] = useState("All");
  const [currentlyEditingId, setCurrentlyEditingId] = useState("");

  function addTask(task) {
    setTasks([
      ...tasks, 
      task
    ]);
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function clearAllTasks(){
    setTasks([]);
  }

  function toggleTaskCompletion(id){
    setTasks(tasks.map((task) => (
      task.id === id ? {
        ...task,
        completed: !task.completed
      } : task
    )))
  }

  function toggleAllCompletion(){
    setTasks(tasks.map((task) => (
      {
        ...task,
        completed: !task.completed
      }       
    )
    ));
  }

  function editTaskText(newText, id){
    console.log(newText)
    setTasks(tasks.map((task) => (
      task.id === id ? {
        ...task,
        text: newText
      } : task 
    )))
  }

  function markAllCompleted() {
    setTasks(tasks.map((task) => (
      { 
        ...task,
        completed: !completedAll
      }
    )));
    setCompletedAll(!completedAll);
  }

  const filterList = FILTER_NAMES.map((name) => (
    <FilterButton 
      name={name}
      key={name}
      isPressed={name === filter} 
      setFilter={setFilter}
    />
  ));

  return (
    <div className="app-container bg-slate-800 flex h-screen">
      <div className="m-auto bg-gray-900 white p-6 rounded-lg text-white max-w-xl w-full max-h-full shadow-2xl">
        <h2 className="text-white text-3xl font-bold mb-4 text-center">TASK MANAGER</h2>
        <div className={!tasks.length && 'hidden'}>
          {filterList}
        </div>
        <Form onAddTask={addTask} 
        />
        <ul className="todos overflow-y-auto max-h-[60vh] pr-2">
          {tasks.filter(FILTER_MAP[filter]).map(({ text, id, completed }) => (
            <Todo 
              key={id}
              taskText={text} 
              id={id} 
              completed={completed}
              onDelete={deleteTask} 
              onToggle={toggleTaskCompletion} 
              onUpdate={editTaskText} 
              isEditing={id === currentlyEditingId}
              setCurrentlyEditing={setCurrentlyEditingId}/>
          ))}
        </ul>

        <div className="mt-4 flex justify-around p-2 border-t border-gray-700">
          <button className="text-sm text-red-400 hover:text-red-500 transition" onClick={clearAllTasks}>Clear All</button>
          <button className="text-sm text-sky-400 hover:text-sky-500 transition" onClick={toggleAllCompletion}>Toggle All</button>
          <button className="text-sm text-emerald-400 hover:text-emerald-500 transition" onClick={markAllCompleted}>Complete All</button>
        </div>
        
      </div>
    </div>
  );
}

export default App;