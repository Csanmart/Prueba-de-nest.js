import { Controller, Get, Post, Put, Delete ,Body, Param } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('tasks')
export class TasksController {
    constructor(private readonly taskService: TasksService){}

    @Post()
    create(@Body() body: CreateTaskDto){
        console.log('Body:', body)
        return this.taskService.create(body);
    }

    @Get()
    findAll(){
        return this.taskService.findAll();
    }

    @Put(':id')
    update(
        @Param('id') id: string,
        @Body() body: UpdateTaskDto
    ){
        return this.taskService.update(Number(id), body)
    }
    @Delete(':id')
    delete(
        @Param('id') id: string
    ){
        return this.taskService.delete(Number(id))
    }
    
};
