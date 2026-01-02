import { useState } from "react";
import PropTypes from "prop-types";
import { nanoid } from 'nanoid';
import plus from '../icons/more.png';

function Form ({ onAddTask }) {

  const [newTaskText, setNewTaskText] = useState("");

  function handleFormSubmit(e) {
    e.preventDefault();
    const todoText = newTaskText.trim();
    if (!todoText) return;
    onAddTask({
      text: todoText,
      id: `task-${nanoid()}`, 
      completed: false
    });
    clearForm();
  }

  function clearForm() {
    setNewTaskText("");
  }

  return (
    <form className="text-white flex gap-2 w-full mb-6" onSubmit={handleFormSubmit}>
      <label htmlFor="task-input" className="flex-1" > 
        <span className="hidden">New Task</span>
        <input 
          id="task-input" 
          className="w-full text-white px-3 py-2 border-0 border-b-2 border-indigo-400 bg-transparent outline-0 focus:border-indigo-600 transition placeholder:text-gray-500" 
          type="text" 
          name="task" 
          placeholder="Add New Task" 
          value={newTaskText} 
          onChange={(e) => setNewTaskText(e.target.value)}
        />
      </label>
      <button className="text-inherit bg-indigo-600 w-11 h-11 flex justify-center items-center rounded-full shadow-lg hover:bg-indigo-700 transition" type="submit">
        <img src={plus} alt="plus" className="w-5 h-5"/>
      </button>
    </form>
  )
}

Form.propTypes = {
  onAddTask: PropTypes.func.isRequired, 
};

export default Form;