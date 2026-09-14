/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */
var mergeTwoLists = function(list1, list2) {
  // Nœud fictif facilitant la gestion de la tête de liste
  const dummy = new ListNode(-1);
  let tail = dummy;

  // Parcourir tant qu'il reste des éléments dans les deux listes
  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      tail.next = list1;
      list1 = list1.next;
    } else {
      tail.next = list2;
      list2 = list2.next;
    }
    tail = tail.next;
  }

  // Raccorder le segment restant de la liste non vide
  tail.next = list1 !== null ? list1 : list2;

  // La vraie tête de la liste fusionnée se trouve après le nœud sentinelle
  return dummy.next;
};
