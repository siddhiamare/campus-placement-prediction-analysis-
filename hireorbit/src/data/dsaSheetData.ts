import { DSATopic } from '../types';

export const dsaSheetData: DSATopic[] = [
  {
    id: 'arrays',
    name: 'Arrays & Matrix',
    icon: 'Grid',
    description: 'Foundation of algorithmic problem solving: traversals, in-place modifications, subarrays, and matrix transformations.',
    problems: [
      {
        id: 'two-sum',
        title: 'Two Sum',
        difficulty: 'Easy',
        topic: 'Arrays & Matrix',
        leetcodeUrl: 'https://leetcode.com/problems/two-sum/',
        companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Meta'],
        problemStatement: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume that each input would have exactly one solution, and you may not use the same element twice.',
        constraints: [
          '2 <= nums.length <= 10^4',
          '-10^9 <= nums[i] <= 10^9',
          '-10^9 <= target <= 10^9',
          'Only one valid answer exists.'
        ],
        examples: [
          { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
          { input: 'nums = [3,2,4], target = 6', output: '[1,2]' }
        ],
        hints: [
          'Can we check if the complement `target - nums[i]` exists in the array?',
          'A Hash Map allows O(1) average time lookup for previously seen numbers.'
        ],
        solutions: [
          {
            language: 'cpp',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(N)',
            code: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < nums.size(); ++i) {
            int complement = target - nums[i];
            if (seen.find(complement) != seen.end()) {
                return {seen[complement], i};
            }
            seen[nums[i]] = i;
        }
        return {};
    }
};`
          },
          {
            language: 'java',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(N)',
            code: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int diff = target - nums[i];
            if (map.containsKey(diff)) {
                return new int[]{map.get(diff), i};
            }
            map.put(nums[i], i);
        }
        return new int[]{};
    }
}`
          },
          {
            language: 'python',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(N)',
            code: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        seen = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in seen:
                return [seen[complement], i]
            seen[num] = i
        return []`
          },
          {
            language: 'javascript',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(N)',
            code: `function twoSum(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const diff = target - nums[i];
        if (map.has(diff)) {
            return [map.get(diff), i];
        }
        map.set(nums[i], i);
    }
    return [];
}`
          }
        ]
      },
      {
        id: 'kadanes-algorithm',
        title: 'Maximum Subarray (Kadane’s Algorithm)',
        difficulty: 'Medium',
        topic: 'Arrays & Matrix',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-subarray/',
        companies: ['Amazon', 'Microsoft', 'Adobe', 'TCS Prime', 'Infosys DSE'],
        problemStatement: 'Given an integer array `nums`, find the subarray with the largest sum, and return its sum.',
        constraints: [
          '1 <= nums.length <= 10^5',
          '-10^4 <= nums[i] <= 10^4'
        ],
        examples: [
          { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: 'The subarray [4,-1,2,1] has the largest sum 6.' },
          { input: 'nums = [5,4,-1,7,8]', output: '23' }
        ],
        hints: [
          'If the current running sum becomes negative, is it beneficial to carry it forward?',
          'Reset the running sum to 0 whenever it drops below 0.'
        ],
        solutions: [
          {
            language: 'cpp',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(1)',
            code: `class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int max_sum = nums[0];
        int curr_sum = 0;
        for (int x : nums) {
            curr_sum = max(x, curr_sum + x);
            max_sum = max(max_sum, curr_sum);
        }
        return max_sum;
    }
};`
          },
          {
            language: 'java',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(1)',
            code: `class Solution {
    public int maxSubArray(int[] nums) {
        int maxSoFar = nums[0], curr = 0;
        for (int x : nums) {
            curr += x;
            if (curr > maxSoFar) maxSoFar = curr;
            if (curr < 0) curr = 0;
        }
        return maxSoFar;
    }
}`
          },
          {
            language: 'python',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(1)',
            code: `class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        curr_sum = 0
        max_sum = -float('inf')
        for x in nums:
            curr_sum += x
            if curr_sum > max_sum:
                max_sum = curr_sum
            if curr_sum < 0:
                curr_sum = 0
        return max_sum`
          },
          {
            language: 'javascript',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(1)',
            code: `function maxSubArray(nums) {
    let curr = 0;
    let max = -Infinity;
    for (const num of nums) {
        curr += num;
        if (curr > max) max = curr;
        if (curr < 0) curr = 0;
    }
    return max;
}`
          }
        ]
      },
      {
        id: 'rotate-image',
        title: 'Rotate Image (90 Degrees Clockwise)',
        difficulty: 'Medium',
        topic: 'Arrays & Matrix',
        leetcodeUrl: 'https://leetcode.com/problems/rotate-image/',
        companies: ['Amazon', 'Google', 'Microsoft', 'Goldman Sachs'],
        problemStatement: 'You are given an n x n 2D matrix representing an image, rotate the image by 90 degrees (clockwise) in-place without allocating another matrix.',
        constraints: [
          'n == matrix.length == matrix[i].length',
          '1 <= n <= 20',
          '-1000 <= matrix[i][j] <= 1000'
        ],
        examples: [
          { input: 'matrix = [[1,2,3],[4,5,6],[7,8,9]]', output: '[[7,4,1],[8,5,2],[9,6,3]]' }
        ],
        hints: [
          'Rotate = Transpose the matrix first, then Reverse each row.',
          'Transpose means swapping matrix[i][j] with matrix[j][i].'
        ],
        solutions: [
          {
            language: 'cpp',
            timeComplexity: 'O(N^2)',
            spaceComplexity: 'O(1)',
            code: `class Solution {
public:
    void rotate(vector<vector<int>>& matrix) {
        int n = matrix.size();
        // 1. Transpose
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                swap(matrix[i][j], matrix[j][i]);
            }
        }
        // 2. Reverse each row
        for (int i = 0; i < n; i++) {
            reverse(matrix[i].begin(), matrix[i].end());
        }
    }
};`
          },
          {
            language: 'java',
            timeComplexity: 'O(N^2)',
            spaceComplexity: 'O(1)',
            code: `class Solution {
    public void rotate(int[][] matrix) {
        int n = matrix.length;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int temp = matrix[i][j];
                matrix[i][j] = matrix[j][i];
                matrix[j][i] = temp;
            }
        }
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n / 2; j++) {
                int temp = matrix[i][j];
                matrix[i][j] = matrix[i][n - 1 - j];
                matrix[i][n - 1 - j] = temp;
            }
        }
    }
}`
          },
          {
            language: 'python',
            timeComplexity: 'O(N^2)',
            spaceComplexity: 'O(1)',
            code: `class Solution:
    def rotate(self, matrix: List[List[int]]) -> None:
        n = len(matrix)
        # Transpose
        for i in range(n):
            for j in range(i + 1, n):
                matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
        # Reverse rows
        for row in matrix:
            row.reverse()`
          },
          {
            language: 'javascript',
            timeComplexity: 'O(N^2)',
            spaceComplexity: 'O(1)',
            code: `function rotate(matrix) {
    const n = matrix.length;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
        }
    }
    for (let i = 0; i < n; i++) {
        matrix[i].reverse();
    }
}`
          }
        ]
      }
    ]
  },
  {
    id: 'two-pointers',
    name: 'Two Pointers & Sliding Window',
    icon: 'Maximize2',
    description: 'Techniques for subarray problems, strings, palindromes, and variable/fixed size sliding windows.',
    problems: [
      {
        id: 'trapping-rain-water',
        title: 'Trapping Rain Water',
        difficulty: 'Hard',
        topic: 'Two Pointers & Sliding Window',
        leetcodeUrl: 'https://leetcode.com/problems/trapping-rain-water/',
        companies: ['Google', 'Amazon', 'Microsoft', 'Uber', 'Goldman Sachs'],
        problemStatement: 'Given `n` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
        constraints: [
          'n == height.length',
          '1 <= n <= 2 * 10^4',
          '0 <= height[i] <= 10^5'
        ],
        examples: [
          { input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6', explanation: 'The elevation map traps 6 units of rain water.' }
        ],
        hints: [
          'Water at index i is min(maxLeft, maxRight) - height[i].',
          'Can we use two pointers from left and right maintaining leftMax and rightMax in O(1) space?'
        ],
        solutions: [
          {
            language: 'cpp',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(1)',
            code: `class Solution {
public:
    int trap(vector<int>& height) {
        int left = 0, right = height.size() - 1;
        int leftMax = 0, rightMax = 0, water = 0;
        while (left < right) {
            if (height[left] <= height[right]) {
                if (height[left] >= leftMax) leftMax = height[left];
                else water += leftMax - height[left];
                left++;
            } else {
                if (height[right] >= rightMax) rightMax = height[right];
                else water += rightMax - height[right];
                right--;
            }
        }
        return water;
    }
};`
          },
          {
            language: 'java',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(1)',
            code: `class Solution {
    public int trap(int[] height) {
        int l = 0, r = height.length - 1;
        int maxL = 0, maxR = 0, total = 0;
        while (l < r) {
            if (height[l] <= height[r]) {
                if (height[l] >= maxL) maxL = height[l];
                else total += maxL - height[l];
                l++;
            } else {
                if (height[r] >= maxR) maxR = height[r];
                else total += maxR - height[r];
                r--;
            }
        }
        return total;
    }
}`
          },
          {
            language: 'python',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(1)',
            code: `class Solution:
    def trap(self, height: List[int]) -> int:
        l, r = 0, len(height) - 1
        max_l, max_r = 0, 0
        total = 0
        while l < r:
            if height[l] <= height[r]:
                if height[l] >= max_l: max_l = height[l]
                else: total += max_l - height[l]
                l += 1
            else:
                if height[r] >= max_r: max_r = height[r]
                else: total += max_r - height[r]
                r -= 1
        return total`
          },
          {
            language: 'javascript',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(1)',
            code: `function trap(height) {
    let l = 0, r = height.length - 1;
    let maxL = 0, maxR = 0, res = 0;
    while (l < r) {
        if (height[l] <= height[r]) {
            if (height[l] >= maxL) maxL = height[l];
            else res += maxL - height[l];
            l++;
        } else {
            if (height[r] >= maxR) maxR = height[r];
            else res += maxR - height[r];
            r--;
        }
    }
    return res;
}`
          }
        ]
      },
      {
        id: 'longest-substring-without-repeating',
        title: 'Longest Substring Without Repeating Characters',
        difficulty: 'Medium',
        topic: 'Two Pointers & Sliding Window',
        leetcodeUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
        companies: ['Amazon', 'Microsoft', 'Facebook', 'Bloomberg'],
        problemStatement: 'Given a string `s`, find the length of the longest substring without repeating characters.',
        constraints: [
          '0 <= s.length <= 5 * 10^4',
          's consists of English letters, digits, symbols and spaces.'
        ],
        examples: [
          { input: 's = "abcabcbb"', output: '3', explanation: 'The answer is "abc", with the length of 3.' },
          { input: 's = "bbbbb"', output: '1' }
        ],
        hints: [
          'Maintain a sliding window [left, right] and a hash set or last seen index map of characters.',
          'When duplicate is found, shrink window from left.'
        ],
        solutions: [
          {
            language: 'cpp',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(min(N, M))',
            code: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        vector<int> lastPos(256, -1);
        int maxLen = 0, left = 0;
        for (int right = 0; right < s.length(); right++) {
            if (lastPos[s[right]] >= left) {
                left = lastPos[s[right]] + 1;
            }
            lastPos[s[right]] = right;
            maxLen = max(maxLen, right - left + 1);
        }
        return maxLen;
    }
};`
          },
          {
            language: 'java',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(min(N, M))',
            code: `class Solution {
    public int lengthOfLongestSubstring(String s) {
        int[] last = new int[256];
        Arrays.fill(last, -1);
        int maxLen = 0, left = 0;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            if (last[c] >= left) {
                left = last[c] + 1;
            }
            last[c] = right;
            maxLen = Math.max(maxLen, right - left + 1);
        }
        return maxLen;
    }
}`
          },
          {
            language: 'python',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(min(N, M))',
            code: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        seen = {}
        left = 0
        max_len = 0
        for right, char in enumerate(s):
            if char in seen and seen[char] >= left:
                left = seen[char] + 1
            seen[char] = right
            max_len = max(max_len, right - left + 1)
        return max_len`
          },
          {
            language: 'javascript',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(min(N, M))',
            code: `function lengthOfLongestSubstring(s) {
    const map = new Map();
    let left = 0, maxLen = 0;
    for (let right = 0; right < s.length; right++) {
        const char = s[right];
        if (map.has(char) && map.get(char) >= left) {
            left = map.get(char) + 1;
        }
        map.set(char, right);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}`
          }
        ]
      }
    ]
  },
  {
    id: 'linked-list',
    name: 'Linked List',
    icon: 'Link',
    description: 'Pointer manipulation, reversal, cycle detection, slow-fast pointers, and merges.',
    problems: [
      {
        id: 'reverse-linked-list',
        title: 'Reverse Linked List',
        difficulty: 'Easy',
        topic: 'Linked List',
        leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list/',
        companies: ['Amazon', 'Microsoft', 'Google', 'Apple', 'TCS'],
        problemStatement: 'Given the `head` of a singly linked list, reverse the list, and return the reversed list.',
        constraints: [
          'The number of nodes in the list is in the range [0, 5000].',
          '-5000 <= Node.val <= 5000'
        ],
        examples: [
          { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' }
        ],
        hints: [
          'Maintain three pointers: prev = null, curr = head, nextTemp.',
          'Change curr.next to point to prev in each iteration.'
        ],
        solutions: [
          {
            language: 'cpp',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(1)',
            code: `class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode* prev = nullptr;
        ListNode* curr = head;
        while (curr != nullptr) {
            ListNode* nextTemp = curr->next;
            curr->next = prev;
            prev = curr;
            curr = nextTemp;
        }
        return prev;
    }
};`
          },
          {
            language: 'java',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(1)',
            code: `class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null, curr = head;
        while (curr != null) {
            ListNode next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }
}`
          },
          {
            language: 'python',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(1)',
            code: `class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        prev = None
        curr = head
        while curr:
            next_node = curr.next
            curr.next = prev
            prev = curr
            curr = next_node
        return prev`
          },
          {
            language: 'javascript',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(1)',
            code: `function reverseList(head) {
    let prev = null, curr = head;
    while (curr) {
        let next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}`
          }
        ]
      },
      {
        id: 'linked-list-cycle-ii',
        title: 'Linked List Cycle II (Find Start of Loop)',
        difficulty: 'Medium',
        topic: 'Linked List',
        leetcodeUrl: 'https://leetcode.com/problems/linked-list-cycle-ii/',
        companies: ['Amazon', 'Microsoft', 'Adobe', 'Paytm'],
        problemStatement: 'Given the `head` of a linked list, return the node where the cycle begins. If there is no cycle, return `null`.',
        constraints: [
          'The number of the nodes in the list is in the range [0, 10^4].',
          '-10^5 <= Node.val <= 10^5'
        ],
        examples: [
          { input: 'head = [3,2,0,-4], pos = 1', output: 'tail connects to node index 1' }
        ],
        hints: [
          'Use Floyd’s Tortoise and Hare algorithm.',
          'When slow and fast meet, reset one pointer to head and advance both 1 step at a time until they meet again at the entry.'
        ],
        solutions: [
          {
            language: 'cpp',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(1)',
            code: `class Solution {
public:
    ListNode *detectCycle(ListNode *head) {
        ListNode *slow = head, *fast = head;
        while (fast && fast->next) {
            slow = slow->next;
            fast = fast->next->next;
            if (slow == fast) {
                ListNode* entry = head;
                while (entry != slow) {
                    entry = entry->next;
                    slow = slow->next;
                }
                return entry;
            }
        }
        return nullptr;
    }
};`
          },
          {
            language: 'java',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(1)',
            code: `public class Solution {
    public ListNode detectCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                ListNode entry = head;
                while (entry != slow) {
                    entry = entry.next;
                    slow = slow.next;
                }
                return entry;
            }
        }
        return null;
    }
}`
          },
          {
            language: 'python',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(1)',
            code: `class Solution:
    def detectCycle(self, head: Optional[ListNode]) -> Optional[ListNode]:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
            if slow == fast:
                entry = head
                while entry != slow:
                    entry = entry.next
                    slow = slow.next
                return entry
        return None`
          },
          {
            language: 'javascript',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(1)',
            code: `function detectCycle(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) {
            let entry = head;
            while (entry !== slow) {
                entry = entry.next;
                slow = slow.next;
            }
            return entry;
        }
    }
    return null;
}`
          }
        ]
      }
    ]
  },
  {
    id: 'trees',
    name: 'Trees & BST',
    icon: 'GitBranch',
    description: 'Binary trees, traversals (BFS/DFS), Binary Search Trees, LCA, diameters, and views.',
    problems: [
      {
        id: 'lowest-common-ancestor',
        title: 'Lowest Common Ancestor of a Binary Tree',
        difficulty: 'Medium',
        topic: 'Trees & BST',
        leetcodeUrl: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/',
        companies: ['Amazon', 'Facebook', 'Microsoft', 'Google', 'Salesforce'],
        problemStatement: 'Given a binary tree, find the lowest common ancestor (LCA) of two given nodes `p` and `q`.',
        constraints: [
          'The number of nodes in the tree is in the range [2, 10^5].',
          '-10^9 <= Node.val <= 10^9',
          'All Node.val are unique.',
          'p != q and both p and q will exist in the tree.'
        ],
        examples: [
          { input: 'root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1', output: '3' }
        ],
        hints: [
          'If root is null, p, or q, return root.',
          'Recurse left and right. If both return non-null, root is the LCA.'
        ],
        solutions: [
          {
            language: 'cpp',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(H)',
            code: `class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        if (!root || root == p || root == q) return root;
        TreeNode* left = lowestCommonAncestor(root->left, p, q);
        TreeNode* right = lowestCommonAncestor(root->right, p, q);
        if (left && right) return root;
        return left ? left : right;
    }
};`
          },
          {
            language: 'java',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(H)',
            code: `class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);
        if (left != null && right != null) return root;
        return left != null ? left : right;
    }
}`
          },
          {
            language: 'python',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(H)',
            code: `class Solution:
    def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':
        if not root or root == p or root == q:
            return root
        left = self.lowestCommonAncestor(root.left, p, q)
        right = self.lowestCommonAncestor(root.right, p, q)
        if left and right:
            return root
        return left or right`
          },
          {
            language: 'javascript',
            timeComplexity: 'O(N)',
            spaceComplexity: 'O(H)',
            code: `function lowestCommonAncestor(root, p, q) {
    if (!root || root === p || root === q) return root;
    const left = lowestCommonAncestor(root.left, p, q);
    const right = lowestCommonAncestor(root.right, p, q);
    if (left && right) return root;
    return left || right;
}`
          }
        ]
      }
    ]
  },
  {
    id: 'dynamic-programming',
    name: 'Dynamic Programming',
    icon: 'Layers',
    description: 'Master 1D/2D DP, Knapsack variants, Longest Common Subsequence (LCS), Longest Increasing Subsequence (LIS), and DP on Trees.',
    problems: [
      {
        id: 'coin-change',
        title: 'Coin Change (Minimum Coins)',
        difficulty: 'Medium',
        topic: 'Dynamic Programming',
        leetcodeUrl: 'https://leetcode.com/problems/coin-change/',
        companies: ['Amazon', 'Google', 'Microsoft', 'Bloomberg', 'Goldman Sachs'],
        problemStatement: 'You are given an integer array `coins` representing coins of different denominations and an integer `amount`. Return the fewest number of coins that you need to make up that amount. If not possible, return -1.',
        constraints: [
          '1 <= coins.length <= 12',
          '1 <= coins[i] <= 2^31 - 1',
          '0 <= amount <= 10^4'
        ],
        examples: [
          { input: 'coins = [1,2,5], amount = 11', output: '3', explanation: '11 = 5 + 5 + 1' },
          { input: 'coins = [2], amount = 3', output: '-1' }
        ],
        hints: [
          'Let dp[i] be the minimum coins required to make value i.',
          'dp[i] = min(dp[i], 1 + dp[i - coin]) for each coin <= i.'
        ],
        solutions: [
          {
            language: 'cpp',
            timeComplexity: 'O(amount * coins.length)',
            spaceComplexity: 'O(amount)',
            code: `class Solution {
public:
    int coinChange(vector<int>& coins, int amount) {
        vector<int> dp(amount + 1, amount + 1);
        dp[0] = 0;
        for (int i = 1; i <= amount; i++) {
            for (int c : coins) {
                if (i >= c) {
                    dp[i] = min(dp[i], 1 + dp[i - c]);
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
};`
          },
          {
            language: 'java',
            timeComplexity: 'O(amount * coins.length)',
            spaceComplexity: 'O(amount)',
            code: `class Solution {
    public int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int i = 1; i <= amount; i++) {
            for (int c : coins) {
                if (i >= c) {
                    dp[i] = Math.min(dp[i], 1 + dp[i - c]);
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`
          },
          {
            language: 'python',
            timeComplexity: 'O(amount * coins.length)',
            spaceComplexity: 'O(amount)',
            code: `class Solution:
    def coinChange(self, coins: List[int], amount: int) -> int:
        dp = [float('inf')] * (amount + 1)
        dp[0] = 0
        for i in range(1, amount + 1):
            for c in coins:
                if i >= c:
                    dp[i] = min(dp[i], 1 + dp[i - c])
        return dp[amount] if dp[amount] != float('inf') else -1`
          },
          {
            language: 'javascript',
            timeComplexity: 'O(amount * coins.length)',
            spaceComplexity: 'O(amount)',
            code: `function coinChange(coins, amount) {
    const dp = new Array(amount + 1).fill(amount + 1);
    dp[0] = 0;
    for (let i = 1; i <= amount; i++) {
        for (const c of coins) {
            if (i >= c) {
                dp[i] = Math.min(dp[i], 1 + dp[i - c]);
            }
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`
          }
        ]
      }
    ]
  },
  {
    id: 'graphs',
    name: 'Graphs & Topological Sort',
    icon: 'Network',
    description: 'Graph representations, BFS/DFS traversals, Dijkstra, Kahn algorithm, and Disjoint Set Union (DSU).',
    problems: [
      {
        id: 'number-of-islands',
        title: 'Number of Islands',
        difficulty: 'Medium',
        topic: 'Graphs & Topological Sort',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-islands/',
        companies: ['Amazon', 'Google', 'Microsoft', 'Bloomberg', 'Uber'],
        problemStatement: 'Given an m x n 2D binary grid `grid` which represents a map of "1"s (land) and "0"s (water), return the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.',
        constraints: [
          'm == grid.length',
          'n == grid[i].length',
          '1 <= m, n <= 300',
          'grid[i][j] is "0" or "1".'
        ],
        examples: [
          { input: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]', output: '1' }
        ],
        hints: [
          'Whenever you encounter a "1", trigger a DFS/BFS to visit and sink (convert to "0") all connected land cells.',
          'Count how many times DFS/BFS is triggered from an unvisited "1".'
        ],
        solutions: [
          {
            language: 'cpp',
            timeComplexity: 'O(M * N)',
            spaceComplexity: 'O(M * N)',
            code: `class Solution {
public:
    void dfs(vector<vector<char>>& grid, int r, int c) {
        int m = grid.size(), n = grid[0].size();
        if (r < 0 || c < 0 || r >= m || c >= n || grid[r][c] != '1') return;
        grid[r][c] = '0';
        dfs(grid, r + 1, c);
        dfs(grid, r - 1, c);
        dfs(grid, r, c + 1);
        dfs(grid, r, c - 1);
    }
    int numIslands(vector<vector<char>>& grid) {
        int count = 0;
        for (int i = 0; i < grid.size(); i++) {
            for (int j = 0; j < grid[0].size(); j++) {
                if (grid[i][j] == '1') {
                    count++;
                    dfs(grid, i, j);
                }
            }
        }
        return count;
    }
};`
          },
          {
            language: 'java',
            timeComplexity: 'O(M * N)',
            spaceComplexity: 'O(M * N)',
            code: `class Solution {
    public int numIslands(char[][] grid) {
        int count = 0;
        for (int i = 0; i < grid.length; i++) {
            for (int j = 0; j < grid[0].length; j++) {
                if (grid[i][j] == '1') {
                    count++;
                    dfs(grid, i, j);
                }
            }
        }
        return count;
    }
    private void dfs(char[][] grid, int r, int c) {
        if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] != '1') return;
        grid[r][c] = '0';
        dfs(grid, r + 1, c);
        dfs(grid, r - 1, c);
        dfs(grid, r, c + 1);
        dfs(grid, r, c - 1);
    }
}`
          },
          {
            language: 'python',
            timeComplexity: 'O(M * N)',
            spaceComplexity: 'O(M * N)',
            code: `class Solution:
    def numIslands(self, grid: List[List[str]]) -> int:
        if not grid: return 0
        m, n = len(grid), len(grid[0])
        count = 0
        def dfs(r, c):
            if r < 0 or c < 0 or r >= m or c >= n or grid[r][c] != '1':
                return
            grid[r][c] = '0'
            dfs(r + 1, c)
            dfs(r - 1, c)
            dfs(r, c + 1)
            dfs(r, c - 1)
        for i in range(m):
            for j in range(n):
                if grid[i][j] == '1':
                    count += 1
                    dfs(i, j)
        return count`
          },
          {
            language: 'javascript',
            timeComplexity: 'O(M * N)',
            spaceComplexity: 'O(M * N)',
            code: `function numIslands(grid) {
    let count = 0;
    const m = grid.length, n = grid[0].length;
    function dfs(r, c) {
        if (r < 0 || c < 0 || r >= m || c >= n || grid[r][c] !== '1') return;
        grid[r][c] = '0';
        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
    }
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === '1') {
                count++;
                dfs(i, j);
            }
        }
    }
    return count;
}`
          }
        ]
      }
    ]
  }
];
