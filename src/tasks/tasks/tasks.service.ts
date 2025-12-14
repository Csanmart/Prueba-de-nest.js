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
}
