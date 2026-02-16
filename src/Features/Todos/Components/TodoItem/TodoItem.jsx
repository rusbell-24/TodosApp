import { CompleteIcon } from '../TodoIcon/CompleteIcon';
import { DeleteIcon } from '../TodoIcon/DeleteIcon';
import './TodoItem.css';

function TodoItem(props) {

  return (
    <li className="TodoItem">
      <div className='CompleteIcon-container'>
        <CompleteIcon 
          completed={props.completed}
          onComplete={props.onComplete}
          />
      </div>
      <p className={`TodoItem-p ${props.completed && 'TodoItem-p--complete'}`}>{props.text}</p>
      <DeleteIcon
        onDelete={props.onDelete}
      />
    </li>
  );
}

export { TodoItem };