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
   const fusion = [];
  let i = 0;
  let j = 0;

  while (i < nums1.length || j < nums2.length) {
    if (j >= nums2.length) {
      fusion.push(nums1[i]);
      i++;
    } else if (i >= nums1.length) {
      fusion.push(nums2[j]);
      j++;
    } else if (nums1[i] <= nums2[j]) {
      fusion.push(nums1[i]);
      i++;
    } else {
      fusion.push(nums2[j]);
      j++;
    }
  }

  const n = fusion.length;

  if (n % 2 !== 0) {
    return fusion[Math.floor(n / 2)];
  }

  return (fusion[n / 2 - 1] + fusion[n / 2]) / 2;// TODO : écrire ton code ici
}

// --------------------
// Tests (au moins 3)
// --------------------
console.log(findMedianSortedArrays([1, 3], [2])); // attendu: 2
console.log(findMedianSortedArrays([1, 2], [3, 4])); // attendu: 2.5
console.log(findMedianSortedArrays([], [1])); // attendu: 1 (cas limite)
