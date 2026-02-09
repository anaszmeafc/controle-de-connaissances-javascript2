/*
Exercice 1 — Médiane de deux tableaux triés

Énoncé :
On te donne deux tableaux de nombres triés nums1 et nums2.
Retourner la médiane de l'ensemble des valeurs des deux tableaux réunis.

Rappel :
- Total impair -> élément du milieu
- Total pair -> moyenne des 2 éléments du milieu
*/

function findMedianSortedArrays(nums1, nums2) {
  // TODO : écrire ton code ici
  const nums1Nums2 = [nums1, nums2];


  const n = nums1Nums2.length;
  if (n % 2 !== 0) {
    return nums1Nums2[Math.floor(n / 2)];
  }
  const m1 = nums1Nums2[n / 2 - 1];
  const m2 = nums1Nums2[n / 2];
  return (m1 + m2) / 2;
}




// --------------------
// Tests (au moins 3)
// --------------------
console.log(findMedianSortedArrays([1, 3], [2])); // attendu: 2
console.log(findMedianSortedArrays([1, 2], [3, 4])); // attendu: 2.5
console.log(findMedianSortedArrays([], [1])); // attendu: 1 (cas limite)
