/**
 * Vérifie si un code ASCII correspond à un caractère alphanumérique :
 * 0-9 (48-57), A-Z (65-90), a-z (97-122)
 */
function isAlphanumeric(code) {
  return (
    (code >= 48 && code <= 57) ||
    (code >= 65 && code <= 90) ||
    (code >= 97 && code <= 122)
  );
}

/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    // Avancer left tant que ce n'est pas un caractère valide
    while (left < right && !isAlphanumeric(s.charCodeAt(left))) {
      left++;
    }

    // Reculer right tant que ce n'est pas un caractère valide
    while (left < right && !isAlphanumeric(s.charCodeAt(right))) {
      right--;
    }

    // Comparaison insensible à la casse
    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }

    left++;
    right--;
  }

  return true;
};
