import { Injectable } from '@angular/core';
import { Inventory } from '../models/inventory';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  private inventory: Inventory[] = [];

  constructor() {
    if (typeof window !== 'undefined' && window.localStorage) {
      const savedInventory = localStorage.getItem('inventory');
      this.inventory = savedInventory ? JSON.parse(savedInventory) : [];
    } else {
      this.inventory = [];
    }
  }

  private saveInventory(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('inventory', JSON.stringify(this.inventory));
    }
  }

  getInventory(): Inventory[] {
    return [...this.inventory];
  }
  getInventoryItem(productId: string): Inventory | undefined {
    return this.inventory.find((item) => item.productId === productId);
  }

  addInventory(inventory: Inventory): void {
    if (!inventory.productId) {
      inventory.productId = Date.now().toString();
    }
    this.inventory.push(inventory);
    this.saveInventory();
  }
  deleteInventory(productId: string): void {
    const index = this.inventory.findIndex((item) => item.productId === productId);
    if (index >= 0) {
      this.inventory.splice(index, 1);
      this.saveInventory();
    }
  }
  updateInventory(productId: string, updatedInventory: Inventory): void {
    const index = this.inventory.findIndex((item) => item.productId === productId);
    if (index >= 0) {
      this.inventory[index] = updatedInventory;
      this.saveInventory();
    }
  }
}