import PropTypes from 'prop-types';

function FilterButton ({ name, isPressed, setFilter }) {
  return (
    <button className={`px-3 py-1 mx-1 rounded-full text-sm font-medium transition ${isPressed ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
            onClick={() => setFilter(name)} 
            aria-pressed={isPressed}>
      <span className="sr-only">Show</span>
      <span>{name}</span>
      <span className="sr-only">Tasks</span>
    </button>
  )
}

FilterButton.propTypes = {
  name: PropTypes.string.isRequired,
  isPressed: PropTypes.bool.isRequired,
  setFilter: PropTypes.func.isRequired,
};

export default FilterButton;