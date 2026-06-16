import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Inventory } from '../models/inventory';
import { InventoryService } from '../inventory/inventory-module';

@Component({
  selector: 'app-inventory-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inventory-list.html',
  styleUrl: './inventory-list.css',
})
export class InventoryList {
  @Input() searchText = '';
  @Input() sortOrder: 'newest' | 'oldest' = 'newest';
  @Output() edit = new EventEmitter<Inventory>();

  constructor(private inventoryService: InventoryService) {}

  get filteredInventory(): Inventory[] {
    const text = this.searchText.toLowerCase();
    return this.inventoryService.getInventory()
      .filter((item) =>
        item.productId.toLowerCase().includes(text) ||
        item.productName.toLowerCase().includes(text) ||
        item.category.toLowerCase().includes(text)
      )
      .sort((a, b) => {
        const aTime = new Date(a.createdAt).getTime();
        const bTime = new Date(b.createdAt).getTime();
        return this.sortOrder === 'newest' ? bTime - aTime : aTime - bTime;
      });
  }

  editProduct(item: Inventory): void {
    this.edit.emit(item);
  }

  deleteProduct(productId: string): void {
    this.inventoryService.deleteInventory(productId);
  }
}
