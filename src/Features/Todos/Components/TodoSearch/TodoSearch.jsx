import React from 'react';
import './TodoSearch.css';
import { TodoContext } from '../../../../App/TodoContext';

function TodoSearch() {

  const { searchValue, setSearchValue } = React.useContext(TodoContext);
  
  return (
    <input 
    className="TodoSearch"
    placeholder="Ingresa el texto para buscar tu TODO" 
    value={searchValue}
    onChange={(event) => {
      setSearchValue(event.target.value);
    }}/>
  );
}

export { TodoSearch };