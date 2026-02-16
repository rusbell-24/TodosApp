import React from "react";
import './TodoForm.css';
import { TodoContext } from "../../../../App/TodoContext";

function TodoForm() {

    const{
        setOpenModal,
        addTodo,
    } = React.useContext(TodoContext);

    const [newTodoValue, setNewTodoValue] = React.useState('');

    const onSubmit = (event) => {
        event.preventDefault();
        if(newTodoValue.length === 0) {
            setOpenModal(false);
            return;
        };
        addTodo(newTodoValue);
        setOpenModal(false);
    }

    const onCancel = () => {
        setOpenModal(false);
    } 

    const onChange = (event) => {
        setNewTodoValue(event.target.value);
    }

return (
    <form onSubmit={onSubmit}>
        <label>Escribe tu nuevo TODO</label>
        <textarea 
        placeholder="Escribe tu TODO aquí..."
        value={newTodoValue}
        onChange={onChange}
        />
        
        <div className="TodoForm-buttonContainer">
            <button 
                type="button"
                className="TodoForm-button TodoForm-button--cancel"
                onClick={onCancel}
                >
                    Cancelar
            </button>

            <button
                type="submit"
                className="TodoForm-button TodoForm-button--add"
                >
                    Agregar
            </button>
        </div>
        
    </form>
);
}

export { TodoForm };