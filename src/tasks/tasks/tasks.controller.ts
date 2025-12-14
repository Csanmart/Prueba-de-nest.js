import { Controller, Get, Post, Put,Body, Param } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('tasks')
export class TasksController {
    constructor(private readonly taskService: TasksService){}

    @Post()
    create(@Body() body: CreateTaskDto){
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
    
};
