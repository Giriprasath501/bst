
function randomArray(size = 10, max = 100) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * max));
}


class Node {
  constructor(data, left = null, right = null) {
    this.data = data;
    this.left = left;
    this.right = right;
  }
}

class Tree {
  constructor(array) {
    this.root = this.buildTree([...new Set(array)].sort((a, b) => a - b));
  }

  buildTree(array) {
    if (array.length === 0) return null;
    const mid = Math.floor(array.length / 2);
    const root = new Node(array[mid]);
    root.left = this.buildTree(array.slice(0, mid));
    root.right = this.buildTree(array.slice(mid + 1));
    return root;
  }

  insert(value, node = this.root) {
    if (!node) return new Node(value);
    if (value < node.data) node.left = this.insert(value, node.left);
    else if (value > node.data) node.right = this.insert(value, node.right);
    return node;
  }

  find(value, node = this.root) {
    if (!node) return null;
    if (node.data === value) return node;
    return value < node.data
      ? this.find(value, node.left)
      : this.find(value, node.right);
  }

  height(value) {
    const node = this.find(value);
    if (!node) return -1;
    function _height(n) {
      if (!n) return -1;
      return 1 + Math.max(_height(n.left), _height(n.right));
    }
    return _height(node);
  }

  isBalanced(node = this.root) {
    if (!node) return true;
    const leftHeight = node.left ? this.height(node.left.data) : -1;
    const rightHeight = node.right ? this.height(node.right.data) : -1;
    const diff = Math.abs(leftHeight - rightHeight);
    return diff <= 1 && this.isBalanced(node.left) && this.isBalanced(node.right);
  }

  rebalance() {
    const values = [];
    this.inorder((node) => values.push(node.data));
    this.root = this.buildTree(values);
  }

  
  levelOrder(callback) {
    const queue = [this.root];
    while (queue.length) {
      const node = queue.shift();
      callback(node);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  inorder(callback, node = this.root) {
    if (!node) return;
    this.inorder(callback, node.left);
    callback(node);
    this.inorder(callback, node.right);
  }

  preorder(callback, node = this.root) {
    if (!node) return;
    callback(node);
    this.preorder(callback, node.left);
    this.preorder(callback, node.right);
  }

  postorder(callback, node = this.root) {
    if (!node) return;
    this.postorder(callback, node.left);
    this.postorder(callback, node.right);
    callback(node);
  }
}


const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null) return;
  if (node.right !== null) prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  if (node.left !== null) prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};


const numbers = randomArray(15);
console.log("Random numbers:", numbers);
const bst = new Tree(numbers);


console.log("Is balanced?", bst.isBalanced());

/*
console.log("\nLevel order:");
bst.levelOrder((node) => console.log(node.data));
console.log("\nInorder:");
bst.inorder((node) => console.log(node.data));
console.log("\nPreorder:");
bst.preorder((node) => console.log(node.data));
console.log("\nPostorder:");
bst.postorder((node) => console.log(node.data));
*/

[101, 102, 103, 104].forEach((n) => bst.insert(n));


console.log("\nAfter adding large numbers:");
console.log("Is balanced?", bst.isBalanced());


bst.rebalance();
console.log("After rebalancing:");
console.log("Is balanced?", bst.isBalanced());

/*
console.log("\nLevel order:");
bst.levelOrder((node) => console.log(node.data));
console.log("\nInorder:");
bst.inorder((node) => console.log(node.data));
console.log("\nPreorder:");
bst.preorder((node) => console.log(node.data));
console.log("\nPostorder:");
bst.postorder((node) => console.log(node.data));
*/
prettyPrint(bst.root);
