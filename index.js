// 1-misol

// function isBalanced(str) {
// 	const stack = []
// 	const map = {
// 		'(': ')',
// 		'[': ']',
// 		'{': '}',
// 	}
// 	for (let char of str) {
// 		if (map[char]) {
// 			stack.push(char)
// 		} else if (Object.values(map).includes(char)) {
// 			const last = stack.pop()
// 			if (map[last] !== char) {
// 				return false
// 			}
// 		}
// 	}
// 	return stack.length === 0
// }

// console.log(isBalanced('({[()]})'))

// 2-misol

// function twoMax(array) {
// 	let newArray = []
// 	array.sort((a, b) => a - b)
// 	newArray.push(array[array.length - 1], array[array.length - 2])
// 	return newArray
// }
// console.log(twoMax([1, 6, 8, 0, 6, 9]))

// 3-misol

// function twoMaxmultiply(array) {
// 	let multiply = 1
// 	array.sort((a, b) => a - b)
// 	return (multiply *= array[array.length - 1] * array[array.length - 2])
// }

// console.log(twoMaxmultiply([1, 6, 8, 0, 6, 9]))

// Asosiy

// 1-misol

// function isPalindrome(str) {
// 	const reversed = str.split('').reverse().join('')
// 	return str === reversed
// }

// console.log(isPalindrome('leve'));

// 2-misol

// function toBinary(number) {
// 	return number.toString(2)
// }

// console.log(toBinary(5));

// 3-misol

// function swapElements(array, i1, i2) {
// 	let temp = array[i1]
// 	array[i1] = array[i2]
// 	array[i2] = temp
// 	return array
// }

// console.log(swapElements([1, 22, 13, 4], 1, 2))

// 4-misol

// function letterFrequency(str) {
// 	const frequency = {}
// 	for (let char of str) {
// 		if (frequency[char]) {
// 			frequency[char]++
// 		} else {
// 			frequency[char] = 1
// 		}
// 	}
// 	return frequency
// }

// console.log(letterFrequency('javascript'))

// 5-misol

// function isAnagram(str1, str2) {
// 	str1 = str1.split('').sort().join('')
// 	str2 = str2.split('').sort().join('')
// 	return str1 === str2
// }

// console.log(isAnagram('listen', 'silent'))

// 6-misol 

// function longestUniqueSubstring(str) {
// 	let maxLen = 0
// 	let start = 0
// 	const seen = new Set()
// 	for (let end = 0; end < str.length; end++) {
// 		while (seen.has(str[end])) {
// 			seen.delete(str[start])
// 			start++
// 		}
// 		seen.add(str[end])
// 		maxLen = Math.max(maxLen, end - start + 1)
// 	}
// 	return maxLen
// }
// console.log(longestUniqueSubstring('abcabcbb'))

// 7-misol 

// function maxSubArraySum(nums) {
// 	let maxSoFar = nums[0]
// 	let currentMax = nums[0]
// 	for (let i = 1; i < nums.length; i++) {
// 		currentMax = Math.max(nums[i], currentMax + nums[i])
// 		maxSoFar = Math.max(maxSoFar, currentMax)
// 	}
// 	return maxSoFar
// }
// console.log(maxSubArraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]))

// 8-misol 

// function findTwoSum(nums, target) {
// 	const seen = {}
// 	for (let n of nums) {
// 		let diff = target - n
// 		if (diff in seen) return [diff, n]
// 		seen[n] = true
// 	}
// 	return []
// }
// console.log(findTwoSum([2, 7, 11, 15], 9))

// 9-misol 

// function longestConsecutive(nums) {
// 	if (nums.length === 0) return 0
// 	const numSet = new Set(nums)
// 	let longest = 0
// 	for (let n of numSet) {
// 		if (!numSet.has(n - 1)) {
// 			let currentNum = n
// 			let currentStreak = 1
// 			while (numSet.has(currentNum + 1)) {
// 				currentNum++
// 				currentStreak++
// 			}
// 			longest = Math.max(longest, currentStreak)
// 		}
// 	}
// 	return longest
// }
// console.log(longestConsecutive([1, 4, 200, 2, 3]))

// 10-misol 

function sumPositivesAndNegatives(nums) {
	let positivesSum = 0
	let negativesSum = 0
	for (let n of nums) {
		if (n > 0) positivesSum += n
		else if (n < 0) negativesSum += n
	}
	return { positivesSum, negativesSum }
}
console.log(sumPositivesAndNegatives([1, -2, 3, -4, 5]))
