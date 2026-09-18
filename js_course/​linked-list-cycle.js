/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */

/**
 * @param {ListNode} head
 * @return {boolean}
 */
var hasCycle = function(head) {
  // Une liste vide ou à un seul élément sans liaison n'a pas de cycle
  if (!head || !head.next) {
    return false;
  }

  let slow = head;
  let fast = head;

  // Tant que le pointeur rapide peut avancer de deux pas
  while (fast !== null && fast.next !== null) {
    slow = slow.next;        // 1 pas
    fast = fast.next.next;   // 2 pas

    // Si les deux pointeurs se rencontrent, un cycle existe
    if (slow === fast) {
      return true;
    }
  }

  // fast a atteint la fin (null) : aucun cycle
  return false;
};
