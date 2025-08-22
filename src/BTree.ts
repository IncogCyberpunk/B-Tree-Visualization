export interface BTreeNode {
  keys: number[];
  children: BTreeNode[];
  isLeaf: boolean;
}

export class BTree {
  private root: BTreeNode;
  private minDegree: number;

  constructor(minDegree: number = 3) {
    this.minDegree = minDegree;
    this.root = {
      keys: [],
      children: [],
      isLeaf: true
    };
  }

  insert(key: number): void {
    if (this.root.keys.length === (2 * this.minDegree) - 1) {
      const newRoot: BTreeNode = {
        keys: [],
        children: [this.root],
        isLeaf: false
      };
      this.root = newRoot;
      this.splitChild(newRoot, 0);
    }
    this.insertNonFull(this.root, key);
  }

  private insertNonFull(node: BTreeNode, key: number): void {
    let i = node.keys.length - 1;

    if (node.isLeaf) {
      node.keys.push(0);
      while (i >= 0 && node.keys[i] > key) {
        node.keys[i + 1] = node.keys[i];
        i--;
      }
      node.keys[i + 1] = key;
    } else {
      while (i >= 0 && node.keys[i] > key) {
        i--;
      }
      i++;
      
      if (node.children[i].keys.length === (2 * this.minDegree) - 1) {
        this.splitChild(node, i);
        if (node.keys[i] < key) {
          i++;
        }
      }
      this.insertNonFull(node.children[i], key);
    }
  }

  private splitChild(parent: BTreeNode, index: number): void {
    const fullChild = parent.children[index];
    const newChild: BTreeNode = {
      keys: [],
      children: [],
      isLeaf: fullChild.isLeaf
    };

    const mid = this.minDegree - 1;
    
    for (let j = 0; j < mid; j++) {
      newChild.keys.push(fullChild.keys[j + this.minDegree]);
    }

    if (!fullChild.isLeaf) {
      for (let j = 0; j < this.minDegree; j++) {
        newChild.children.push(fullChild.children[j + this.minDegree]);
      }
      fullChild.children.splice(this.minDegree);
    }

    parent.children.splice(index + 1, 0, newChild);
    parent.keys.splice(index, 0, fullChild.keys[mid]);
    
    fullChild.keys.splice(mid);
  }

  delete(key: number): void {
    this.deleteFromNode(this.root, key);
    
    if (this.root.keys.length === 0 && !this.root.isLeaf) {
      this.root = this.root.children[0];
    }
  }

  private deleteFromNode(node: BTreeNode, key: number): void {
    let i = 0;
    while (i < node.keys.length && key > node.keys[i]) {
      i++;
    }

    if (i < node.keys.length && key === node.keys[i]) {
      if (node.isLeaf) {
        node.keys.splice(i, 1);
      } else {
        this.deleteFromNonLeaf(node, i);
      }
    } else if (!node.isLeaf) {
      const shouldMerge = i === node.keys.length;
      
      if (node.children[i].keys.length < this.minDegree) {
        this.fill(node, i);
      }

      if (shouldMerge && i > node.keys.length) {
        this.deleteFromNode(node.children[i - 1], key);
      } else {
        this.deleteFromNode(node.children[i], key);
      }
    }
  }

  private deleteFromNonLeaf(node: BTreeNode, index: number): void {
    const key = node.keys[index];

    if (node.children[index].keys.length >= this.minDegree) {
      const predecessor = this.getPredecessor(node, index);
      node.keys[index] = predecessor;
      this.deleteFromNode(node.children[index], predecessor);
    } else if (node.children[index + 1].keys.length >= this.minDegree) {
      const successor = this.getSuccessor(node, index);
      node.keys[index] = successor;
      this.deleteFromNode(node.children[index + 1], successor);
    } else {
      this.merge(node, index);
      this.deleteFromNode(node.children[index], key);
    }
  }

  private getPredecessor(node: BTreeNode, index: number): number {
    let current = node.children[index];
    while (!current.isLeaf) {
      current = current.children[current.children.length - 1];
    }
    return current.keys[current.keys.length - 1];
  }

  private getSuccessor(node: BTreeNode, index: number): number {
    let current = node.children[index + 1];
    while (!current.isLeaf) {
      current = current.children[0];
    }
    return current.keys[0];
  }

  private fill(node: BTreeNode, index: number): void {
    if (index !== 0 && node.children[index - 1].keys.length >= this.minDegree) {
      this.borrowFromPrev(node, index);
    } else if (index !== node.children.length - 1 && node.children[index + 1].keys.length >= this.minDegree) {
      this.borrowFromNext(node, index);
    } else {
      if (index !== node.children.length - 1) {
        this.merge(node, index);
      } else {
        this.merge(node, index - 1);
      }
    }
  }

  private borrowFromPrev(node: BTreeNode, index: number): void {
    const child = node.children[index];
    const sibling = node.children[index - 1];

    child.keys.unshift(node.keys[index - 1]);
    node.keys[index - 1] = sibling.keys.pop()!;

    if (!child.isLeaf) {
      child.children.unshift(sibling.children.pop()!);
    }
  }

  private borrowFromNext(node: BTreeNode, index: number): void {
    const child = node.children[index];
    const sibling = node.children[index + 1];

    child.keys.push(node.keys[index]);
    node.keys[index] = sibling.keys.shift()!;

    if (!child.isLeaf) {
      child.children.push(sibling.children.shift()!);
    }
  }

  private merge(node: BTreeNode, index: number): void {
    const child = node.children[index];
    const sibling = node.children[index + 1];

    child.keys.push(node.keys[index]);
    child.keys.push(...sibling.keys);

    if (!child.isLeaf) {
      child.children.push(...sibling.children);
    }

    node.keys.splice(index, 1);
    node.children.splice(index + 1, 1);
  }

  search(key: number): boolean {
    return this.searchNode(this.root, key);
  }

  private searchNode(node: BTreeNode, key: number): boolean {
    let i = 0;
    while (i < node.keys.length && key > node.keys[i]) {
      i++;
    }

    if (i < node.keys.length && key === node.keys[i]) {
      return true;
    }

    if (node.isLeaf) {
      return false;
    }

    return this.searchNode(node.children[i], key);
  }

  getTreeStructure(): any {
    return this.nodeToObject(this.root);
  }

  private nodeToObject(node: BTreeNode): any {
    return {
      keys: [...node.keys],
      isLeaf: node.isLeaf,
      children: node.children.map(child => this.nodeToObject(child))
    };
  }
}