import { useEffect, useState, useRef } from "react";
import PropTypes from "prop-types";
import trashcan from '../icons/trashcan.svg';
import edit from '../icons/edit.svg';

function Todo ({ taskText, id, completed, onDelete, onToggle, onUpdate, isEditing, setCurrentlyEditing }) {

  const [editingText, setEditingText] = useState(taskText);

  const editingInput = useRef(null);

  useEffect(() => {
    if (!isEditing) return;
    editingInput.current.focus();
  }, [isEditing]);
  
  function handleEditSubmit(e) {
    e.preventDefault();
    const text = editingText.trim();
    if (!text) return;
    onUpdate(text, id);
    setCurrentlyEditing(""); 
  }

  function handleEditChange (e) {
    setEditingText(e.target.value);
  }

  function toggleEditMode () {
    if (isEditing) {
      onUpdate(editingText.trim(), id);
      setCurrentlyEditing("");
    } else {
      setCurrentlyEditing(id);
    }
  }

  return (
    <li className="relative flex items-center text-white bg-gray-800 mb-3 p-3 rounded-md transition hover:bg-gray-700" id={id} key={id} data-completed={completed}>
      <label htmlFor={`input-${id}`} className="group cursor-pointer flex items-center flex-1" >
        <input 
          checked={completed} 
          onChange={() => onToggle(id)} 
          className="appearance-none w-4 h-4 mr-3 border-2 border-indigo-400 rounded-full cursor-pointer ease-linear duration-200 group-hover:border-indigo-300 checked:border-indigo-600 checked:bg-indigo-600" 
          id={`input-${id}` } 
          type="checkbox" />
        <span className={`text-base flex-1 ${completed ? 'line-through text-gray-500' : 'text-white'}`}>{taskText}</span>
      </label>
      
      <form className={`absolute left-0 right-0 h-full p-3 bg-gray-800 rounded-md flex items-center ${!isEditing ? 'hidden' : ''}`} onSubmit={handleEditSubmit}>
        <input 
          ref={editingInput} 
          className="flex-1 bg-transparent text-white outline-none border-b border-indigo-400 mr-2 text-base" 
          id={`edit-box-${id}`} 
          type="text" 
          value={editingText} 
          onChange={handleEditChange}
          onBlur={handleEditSubmit}
        />
        <button className="hidden" type="submit">Update</button>
      </form>
      
      <button className="ml-auto p-1 rounded-full hover:bg-gray-600 transition" onClick={toggleEditMode}>
        <img src={edit} alt="edit" className="w-5 h-5"/>
      </button> 
      <button className="ml-2 p-1 rounded-full hover:bg-gray-600 transition" onClick={() => onDelete(id)}>
        <img src={trashcan} alt="delete" className="w-5 h-5"/>
      </button>
    </li>
  )
}

Todo.propTypes = {
  taskText: PropTypes.string.isRequired, 
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  completed: PropTypes.bool.isRequired,
  onDelete: PropTypes.func.isRequired, 
  onToggle: PropTypes.func.isRequired, 
  onUpdate: PropTypes.func.isRequired, 
  isEditing: PropTypes.bool.isRequired,
  setCurrentlyEditing: PropTypes.func.isRequired,
};

export default Todo;