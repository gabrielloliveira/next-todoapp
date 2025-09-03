export class StorageService {
  private storage: Map<string, any> = new Map();

  public setItem(key: string, value: any): void {
    if (!this.storage.has(key)) {
      this.storage.set(key, []);
    }
    this.storage.get(key)?.push(value);
  }

  public getItems(key: string): any | undefined {
    return this.storage.get(key);
  }

  public removeItem(key: string, item: any): void {
    const items = this.storage.get(key);
    if (items) {
      this.storage.set(key, items.filter((i: any) => i !== item));
    }
  }

  public clear(key: string): void {
    this.storage.delete(key);
  }
}
