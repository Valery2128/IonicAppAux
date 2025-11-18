import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private key = 'emergencyContacts';

  getAll() {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  add(contact: any) {
    const arr = this.getAll();
    arr.push(contact);
    localStorage.setItem(this.key, JSON.stringify(arr));
  }

  remove(index: number) {
    const arr = this.getAll();
    arr.splice(index, 1);
    localStorage.setItem(this.key, JSON.stringify(arr));
  }

  toggleQuarantine(index: number) {
    const arr = this.getAll();
    if (arr[index]) {
      arr[index].isQuarantined = !arr[index].isQuarantined;
      localStorage.setItem(this.key, JSON.stringify(arr));
    }
  }
}
