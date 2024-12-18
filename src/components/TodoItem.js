// src/components/TodoItem.js
import { Badge, ListGroup } from 'react-bootstrap';

const TodoItem = ({ text, done, id, markAsDone, deleteTodo }) => {
  return (
    <ListGroup.Item>
      {done ? (
        <>
          <span style={{ textDecoration: 'line-through' }}>{text}</span>
          <span className='float-end'>&#128077;</span>
        </>
      ) : (
        <>
          {text}
          <Badge onClick={() => markAsDone(id)} pill bg='success' className='float-end'>&#10003;</Badge>
        </>
      )}
      <Badge onClick={() => deleteTodo(id)} pill bg='danger' className='float-end'>❌</Badge>
    </ListGroup.Item>
  );
};

export default TodoItem;
