/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var invertTree = function(root) {
  // Cas de base : arbre ou sous-arbre vide
  if (root === null) {
    return null;
  }

  // Échange des enfants gauche et droit
  const temp = root.left;
  root.left = root.right;
  root.right = temp;

  // Inversion récursive des sous-arbres
  invertTree(root.left);
  invertTree(root.right);

  return root;
};
