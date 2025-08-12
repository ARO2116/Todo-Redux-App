import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';
import { filterTasks } from '../redux/actions/taskActions';

const ListTask = () => {
  const tasks = useSelector(state => {
    if (state.filter === 'done') {
      return state.tasks.filter(task => task.isDone);
    } else if (state.filter === 'notDone') {
      return state.tasks.filter(task => !task.isDone);
    }
    return state.tasks;
  });
  
  const dispatch = useDispatch();

  return (
    <div>
      <div>
        <button onClick={() => dispatch(filterTasks('all'))}>All</button>
        <button onClick={() => dispatch(filterTasks('done'))}>Done</button>
        <button onClick={() => dispatch(filterTasks('notDone'))}>Not Done</button>
      </div>
      <div>
        {tasks.map(task => (
          <Task key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default ListTask;