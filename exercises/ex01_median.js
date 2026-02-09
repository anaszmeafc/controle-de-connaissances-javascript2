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
    
    var num = nums1.concat(nums2);

    
    var longeur = num.length;
    var moy = Math.floor(longeur / 2);
  if (longeur % 2 !== 0) {
        return num[moy];
    }
    else {
        return (num[moy - 1] + num[moy]) / 2;
    }
}


// --------------------
// Tests (au moins 3)
// --------------------
console.log(findMedianSortedArrays([1, 3], [2])); // attendu: 2
console.log(findMedianSortedArrays([1, 2], [3, 4])); // attendu: 2.5
console.log(findMedianSortedArrays([], [1])); // attendu: 1 (cas limite)
