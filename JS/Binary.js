/* Binary Search */
// Always applicable on sorted area

/* P-1 */
let Arr1 = [3, 4, 6, 7, 9, 10, 12, 16, 17]; // n = 8

function BS1(arr, n, target) {}

function BinarySearch1(arr, n, target) {
  /* Step-1 = Sort the array */
  arr = arr.sort((a, b) => a > b);

  let res = -1;
  let low = 0;
  let high = n - 1;
  let mid = 0;

  while (low <= high) {
    /* Step-2 = Find Mid {mid = (low + high)/2} */
    mid = Math.round((low + high) / 2);
    console.log({ mid });

    /* Step-3 = If target > arr[mid] ? eliminate left and low = mid + 1 OR If target < arr[mid] ? eliminate right and high = mid - 1 */
    if (target === arr[mid]) {
      // Break Loop
      res = mid;
      console.log("target === arr[mid] ", `${target} === ${arr[mid]}`);
      break;
    } else if (target > arr[mid]) {
      // Eliminate Left
      console.log("target > arr[mid] ", `${target} > ${arr[mid]}`);
      low = mid + 1;
    } else {
      // Eliminate Right
      console.log("target < arr[mid] ", `${target} < ${arr[mid]}`);
      high = mid - 1;
    }
  }

  return res;
}

// const ans1 = BinarySearch1(Arr1, Arr1.length, 4);
// console.log({ ans1 });

// By Recursion
function RecursiveBinarySearch(arr, n, target, low, high) {
  if (low > high) {
    return -1;
  }
  let mid = Math.round((low + high) / 2);
  console.log({ mid });
  if (target === arr[mid]) {
    console.log(`${target} === ${arr[mid]}`);
    return mid;
  } else if (target > arr[mid]) {
    console.log(`${target} > ${arr[mid]}`);
    return RecursiveBinarySearch(arr, n, target, mid + 1, high);
  } else {
    console.log(`${target} < ${arr[mid]}`);
    return RecursiveBinarySearch(arr, n, target, low, mid - 1);
  }
}

const ans2 = RecursiveBinarySearch(Arr1, Arr1.length, 6, 0, Arr1.length - 1);
console.log({ ans2 });
