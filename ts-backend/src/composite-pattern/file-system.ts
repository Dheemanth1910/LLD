interface FileSystemItem {
  getName(): string;
  getSize(): number;
  print(indent: string): void;
}

export class File implements FileSystemItem {
  constructor(
    private name: string,
    private size: number,
  ) {}
  getName(): string {
    return this.name;
  }
  getSize(): number {
    return this.size;
  }
  print(indent: string = ""): void {
    console.log(`${indent}${this.name} (${this.size} KB)`);
  }
}

export class Folder implements FileSystemItem {
  private children: FileSystemItem[] = [];
  constructor(private name: string) {}
  getName(): string {
    return this.name;
  }
  getSize(): number {
    let totalSize: number = 0;
    this.children.forEach((child) => {
      totalSize += child.getSize();
    });
    return totalSize;
  }
  print(indent: string): void {
    console.log(`${indent}${this.name} (${this.getSize()} KB)`);
    this.children.forEach((child) => {
      child.print(`${indent}` + "  ");
    });
  }
  add(item: FileSystemItem): void {
    this.children.push(item);
  }
  remove(item: FileSystemItem): void {
    this.children = this.children.filter((child) => child !== item);
  }
}
