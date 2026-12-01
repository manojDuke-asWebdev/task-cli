// package
const fs = require("fs");

// configurable
const FILE_NAME = "./task.json";

var taskList = fs.existsSync(FILE_NAME)
				? JSON.parse(fs.readFileSync(FILE_NAME, "utf-8"))
				: []
				
const save = () => fs.writeFileSync(FILE_NAME, JSON.stringify(taskList, null, 2));

const [op, key, value] = process.argv.slice(2);

const addTask = (newItem) => {
	taskList = [
		...taskList,
		{
			id: taskList.length + 1,
			...newItem,
			status: 'todo',
			createdAt: new Date(),
			updateAt: new Date()
		}
	]
	
	return 0;
}

const updateTask = (item, target) => {
	taskList = taskList.map(e => {
		return e.id == target 
			? {
				...e,
				...item,
				updateAt: new Date()
			}
			:e;
	})
	
	return 0;
}

const deleteTask = (target) => {
	taskList = taskList.filter(e => {
		if(e.id != target) return e;
	})
	
	return 0;
}

const markAsInProgress = (target) => {
	taskList = taskList.map(e => {
		return e.id == target 
				? {
					...e,
					status: 'in-progress',
					updateAt: new Date()
				}:e
	})
	
	return 0;
}

const markAsDone = (target) => {
	taskList = taskList.map(e => {
		return e.id == target 
				? {
					...e,
					status: 'done',
					updateAt: new Date()
				}:e
	})
	
	return 0;
}

switch(op) {
	case 'add':
		addTask({name: key});
		console.log('add');
		break;
	case 'update':
		updateTask({name: value}, key)
		console.log('update');
		break;
	case 'delete':
		deleteTask(key);
		console.log('delete');
		break;
	case 'mark-in-progress':
		markAsInProgress(key);
		console.log('mark-in-progress');
		break;
	case 'mark-done':
		markAsDone(key)
		console.log('mark-done');
		break;
	case 'list':
		if(key === 'all')
			taskList.forEach(e => {
				console.log(e.name);
			})
		if(key === 'done')
			taskList.forEach(e -> {
				if(e.status === 'done')
					console.log(e.name);
			})
		if(key === 'not done' || key === 'todo')
			taskList.forEach(e -> {
				if(e.status === 'todo')
					console.log(e.name);
			})
		if(key === 'in progress')
			taskList.forEach(e -> {
				if(e.status === 'in-progress')
					console.log(e.name);
			}) 
		break;
		
}

save();

console.log(taskList);