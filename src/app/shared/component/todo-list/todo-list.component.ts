import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { ITodo } from '../../model/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  TodoArr !:  Array<ITodo>
  constructor(private todoservice : TodoService,
              private matdialog : MatDialog,
              private snackbar : SnackbarService

  ) { }

  ngOnInit(): void {
    this.todoservice.fetchtodos()
    .subscribe({
      next : data => this.TodoArr = data
    })
  }
  onRemove(todoid : string){
    let config = new MatDialogConfig()
    config.width = '300px'
    config.disableClose = true
    config.data = `Are you Sure? You Want To Remove This id ${todoid} `

    let matref = this.matdialog.open(GetConfirmationComponent,config)
    matref.afterClosed()
    .subscribe(res =>{
      if(res){
        this.todoservice.onremove(todoid)
        .subscribe({
          next : data => this.snackbar.opensnackbar(data.msg),
          error : err => this.snackbar.opensnackbar(err.msg)
        })
      }
    })
  }
  onEdit(todo : ITodo){
    this.todoservice.edittodosub$.next(todo)
  }
  TrackByFun(index : number, todo : ITodo){
    return todo.todoid
  }

}
