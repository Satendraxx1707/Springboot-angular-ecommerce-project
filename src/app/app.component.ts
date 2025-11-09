import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductListComponent } from './product-list/product-list.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet ,ProductListComponent, CommonModule,FormsModule ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {


  title = 'satendrait_ecomm_frontend1';






searchQuery = '';
cartCount = 2;
totalPrice = 19.22;

onSearch() {
  console.log('Searching:', this.searchQuery);
}

goToCart() {
  console.log('/cart');
}
}         