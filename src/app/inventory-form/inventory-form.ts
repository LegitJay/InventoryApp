import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Inventory } from '../models/inventory';
import { InventoryService } from '../inventory/inventory-module';
import { InventoryList } from '../inventory-list/inventory-list';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, InventoryList],
  templateUrl: './inventory-form.html',
  styleUrl: './inventory-form.css',
})
export class Home {
  productId = '';
  productName = '';
  imageUrl = '';
  quantity = 0;
  price = 0;
  expirationDate = '';
  category = '';
  searchText = '';
  sortOrder: 'newest' | 'oldest' = 'newest';
  isEditMode = false;
  editingItem: Inventory | null = null;

  constructor(private inventoryService: InventoryService) { }

  saveProduct(): void {
    const item: Inventory = {
      productId: this.productId.trim() || Date.now().toString(),
      productName: this.productName.trim(),
      quantity: Number(this.quantity),
      price: Number(this.price),
      expirationDate: this.expirationDate ? new Date(this.expirationDate).toISOString() : (this.editingItem?.expirationDate ?? null),
      category: this.category.trim(),
      imageUrl: this.imageUrl.trim(),
      createdAt: this.editingItem?.createdAt ?? new Date().toISOString(),
    };

    if (this.isEditMode && this.editingItem) {
      this.inventoryService.updateInventory(this.editingItem.productId, item);
    } else {
      this.inventoryService.addInventory(item);
    }

    this.clearForm();
  }

  editProduct(item: Inventory): void {
    this.isEditMode = true;
    this.editingItem = item;
    this.productId = item.productId;
    this.productName = item.productName;
    this.imageUrl = item.imageUrl;
    this.quantity = item.quantity;
    this.price = item.price;
    this.expirationDate = item.expirationDate ?? '';
    this.category = item.category;
  }

  cancelEdit(): void {
    this.clearForm();
  }

  clearForm(): void {
    this.productId = '';
    this.productName = '';
    this.imageUrl = '';
    this.quantity = 0;
    this.price = 0;
    this.expirationDate = '';
    this.category = '';
    this.isEditMode = false;
    this.editingItem = null;
  }
}
