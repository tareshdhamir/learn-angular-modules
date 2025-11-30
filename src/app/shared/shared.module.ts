import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlertComponent } from './alert/alert.component';


@NgModule({
  declarations: [
    AlertComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [
    AlertComponent,
    CommonModule,
    FormsModule
  ]
})
export class SharedModule { }
