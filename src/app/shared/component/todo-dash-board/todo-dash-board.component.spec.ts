import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoDashBoardComponent } from './todo-dash-board.component';

describe('TodoDashBoardComponent', () => {
  let component: TodoDashBoardComponent;
  let fixture: ComponentFixture<TodoDashBoardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodoDashBoardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoDashBoardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
