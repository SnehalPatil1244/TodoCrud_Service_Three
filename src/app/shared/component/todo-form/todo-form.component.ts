import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ITodo } from '../../model/todo';
import { TodoService } from '../../services/todo.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  edittodo !: ITodo
isInEditMode : boolean = false
@ViewChild('todoform') todoform !: NgForm
  constructor(private todoservice :TodoService,
    private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.patcheditvalue()
  }
  ontodosubmit(){
    if(this.todoform.valid){
      let todoobj : ITodo = {
        ...this.todoform.value,todoid : Date.now.toString()
      }
      this.todoform.reset()
      this.todoservice.addnewtodo(todoobj)
      .subscribe({
        next : data => this.snackbar.opensnackbar(data.msg),
        error : err => this.snackbar.opensnackbar(err.msg)
      })
    }
  }
  patcheditvalue(){
    this.todoservice.edittodosub$.subscribe({
      next : data =>{
        this.edittodo = data
        this.isInEditMode = true
        this.todoform.form.patchValue(data)
      }
    })
  }
  onupdate(){
    if(this.todoform.valid){
      let updatedobj : ITodo = {
        ...this.todoform.value,todoid : this.edittodo.todoid
      }
      this.todoform.reset()
      this.isInEditMode = false
      this.todoservice.onupdatetodo(updatedobj)
      .subscribe({
        next : data => this.snackbar.opensnackbar(data.msg),
        error : err => this.snackbar.opensnackbar(err.msg)
      })
    }
  }

}
