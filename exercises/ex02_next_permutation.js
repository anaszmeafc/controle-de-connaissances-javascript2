/*
Exercice 2 — Permutation suivante

Énoncé :
Écrire nextPermutation(nums) qui modifie nums sur place pour obtenir la permutation suivante
dans l'ordre lexicographique. Si nums est la dernière permutation, la transformer en plus petite
(permutation triée en ordre croissant).
*/

function nextPermutation(nums) {
  let i = nums.length - 2

  while(i >= 0 && nums[i] >= nums[i + 1]){
    i--;
  }

  if(i >= 0){
    let j = nums.length -1

    while(nums[j] <= nums[i]){
      j--
    }

    [nums[i], nums[j]] = [nums[j], nums[i]]
  }

  let gauche = i + 1
  let droite = nums.length - 1

  while(nums[gauche], nums[droite] = nums[droite], nums[gauche]){
    gauche++;
    droite--;
  }
}

let d = [5, 6, 7];
nextPermutation(d)
console.log(d)

let e = [2, 2, 9];
nextPermutation(e)
console.log(e)

let f = [7, 6, 5, 4]
nextPermutation(f)
console.log(f)

let a = [1, 2, 3];
nextPermutation(a);
console.log(a); // attendu: [1,3,2]

let b = [3, 2, 1];
nextPermutation(b);
console.log(b); // attendu: [1,2,3]

let c = [1, 1, 5];
nextPermutation(c);
console.log(c); // attendu: [1,5,1]
