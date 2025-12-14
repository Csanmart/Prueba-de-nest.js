import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';


type Task = {
  id: number;
  title: string;
  done: boolean;
};

@Injectable()
export class TasksService {
    private tasks:Task[] = [];
    
    //Crear utilizando post
    create(task: CreateTaskDto){
        const newTask = {
            id: Date.now(),
            ...task,
        }
        this.tasks.push(newTask)
        return newTask
    }
    //Mostrar Todos los get 
    findAll(){
        return this.tasks
    }

    //Actualizar utilizando put
    update(id:number, data: UpdateTaskDto){
        const task = this.tasks.find(t=> t.id === id);

        if(!task){
            throw new NotFoundException('Task no encontrada');
        }

        Object.assign(task, data);
        return task;
    }

    delete(id:number){
        const index = this.tasks.findIndex(t => t.id === id);

        if(index === -1){
            throw new NotFoundException('Task no encontrada');
        }

        const deleteTask = this.tasks[index];
        this.tasks.splice(index, 1);

        return{
            message: 'Task eliminado con exito',
            task: deleteTask
        }
    }
}
