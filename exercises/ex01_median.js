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
  const total = nums1.concat(nums2)
  total.sort((a, b) => a - b)

  const n = total.length
  const mid = Math.floor(n / 2)

  if(n % 2 === 1){
    return total[mid]
  } else {
    return (total[mid - 1] + total[mid]) / 2
  }
}

console.log(findMedianSortedArrays([ ], [1]))
console.log(findMedianSortedArrays([-5, -3, -1], [2, 4]))
console.log(findMedianSortedArrays([2, 4, 6], [3 ,5 ,7]))
console.log(findMedianSortedArrays([1, 3], [2])); // attendu: 2
console.log(findMedianSortedArrays([1, 2], [3, 4])); // attendu: 2.5
console.log(findMedianSortedArrays([], [1])); // attendu: 1 (cas limite)
