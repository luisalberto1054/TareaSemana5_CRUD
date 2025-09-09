import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from './product.service';
import { ProductoInput } from './product.model';

@Component({
  standalone: true,
  selector: 'app-product-form',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <h2 *ngIf="!isEdit">Crear Producto</h2>
      <h2 *ngIf="isEdit">Editar Producto</h2>
      <form #f="ngForm" (ngSubmit)="onSubmit(f)">
        <div class="form-row">
          <div style="flex:2">
            <label>Nombre</label>
            <input name="nombre" [(ngModel)]="model.nombre" required />
          </div>
          <div style="flex:1">
            <label>Precio</label>
            <input type="number" name="precio" [(ngModel)]="model.precio" step="0.01" required />
          </div>
        </div>
        <div class="form-row">
          <div style="flex:2">
            <label>Descripción</label>
            <input name="descripcion" [(ngModel)]="model.descripcion" />
          </div>
          <div style="flex:1">
            <label>Stock</label>
            <input type="number" name="stock" [(ngModel)]="model.stock" required />
          </div>
        </div>
        <button class="btn-primary" type="submit">{{ isEdit ? 'Guardar' : 'Crear' }}</button>
        <button type="button" (click)="onCancel()">Cancelar</button>
      </form>
    </div>
  `
})
export class ProductFormComponent implements OnInit {
  private svc = inject(ProductService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  isEdit = false;
  id = 0;
  model: ProductoInput = { nombre: '', descripcion: '', precio: 0, stock: 0 };

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdit = true;
      this.id = Number(idParam);
      this.svc.get(this.id).subscribe({ next: (p) => { this.model = { nombre: p.nombre, descripcion: p.descripcion, precio: p.precio, stock: p.stock }; }, error: () => alert('No encontrado') });
    }
  }

  onSubmit(form: NgForm) {
    if (form.invalid) return;
    if (this.isEdit) {
      this.svc.update(this.id, this.model).subscribe({ next: () => this.router.navigateByUrl('/') });
    } else {
      this.svc.create(this.model).subscribe({ next: () => this.router.navigateByUrl('/') });
    }
  }

  onCancel() { this.router.navigateByUrl('/'); }
}
