import { createHash } from 'node:crypto';

class TreeType {
    constructor(
        readonly name: string,
        readonly color: string,
        readonly texture: string,    // imagine this is large
    ) {
        console.log('Creating new tree Type');
    }
    draw(x: number, y: number): void {   // x and y are extrinsic: passed in
        console.log(`Drawing ${this.color} ${this.name} at (${x}, ${y})`);
    }
}

class Tree {
    constructor(
        private x: number,
        private y: number,
        private type: TreeType,
    ) { }

    draw(): void {
        this.type.draw(this.x, this.y);
    }
}


class TreeTypeFactory {
    private static cache: Map<string, TreeType> = new Map();
    getTreeType(name: string, color: string, texture: string): TreeType {
        const hash = createHash('sha256').update(name + '|' + color + '|' + texture).digest('base64');
        const existing = TreeTypeFactory.cache.get(hash);
        if (existing) return existing;

        const treeType = new TreeType(name, color, texture);
        TreeTypeFactory.cache.set(hash, treeType);
        return treeType;

    }
}


export class Forest {
    constructor(private treeFactory: TreeTypeFactory = new TreeTypeFactory()) { }
    createForest(): void {

        const oakTreeType = this.treeFactory.getTreeType('oak', 'reddish-brown', 'plain');
        const neemTreeType = this.treeFactory.getTreeType('neem', 'brown', 'cracky');
        const mangoTreeType = this.treeFactory.getTreeType('mango', 'green', 'textured');
        for (let i = 0; i < 100; i++) {
            let selection: number = Math.floor(Math.random() * 3)
            if (selection == 0) {
                new Tree(i, i, oakTreeType).draw()
            }
            else if (selection == 1) {
                new Tree(i, i, neemTreeType).draw()
            }
            else {
                new Tree(i, i, mangoTreeType).draw()
            }
        }
    }
}