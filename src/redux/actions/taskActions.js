export const addTask = (task) => ({
  type: 'ADD_TASK',
  payload: task
});

export const toggleTask = (id) => ({
  type: 'TOGGLE_TASK',
  payload: id
});

export const editTask = (id, newDescription) => ({
  type: 'EDIT_TASK',
  payload: { id, newDescription }
});

export const filterTasks = (filterType) => ({
  type: 'FILTER_TASKS',
  payload: filterType
});