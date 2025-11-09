import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CurrencyConvertorPipe } from './pipe/currency-convertor-pipe';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,CurrencyConvertorPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pipes-demo-project');
  // Title = "code step by step";
  // name = "DIMPAL";
  // date = new Date()
  // amount = 10;
  // custom pipes  ka niche demo hai 
  amount = 10;

}
