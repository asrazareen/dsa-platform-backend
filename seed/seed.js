import dotenv from "dotenv";
dotenv.config();
import connectDB from "../config/db.js";
import Topic from "../models/topic.js";

const data = [
  {
    title: "Arrays",
    description: "Common array techniques and problems",
    subtopics: [
      {
        title: "Two Pointers",
        problems: [
          {
            name: "Two Sum (Sorted)",
            youtubeLink: "https://www.youtube.com/watch?v=example1",
            leetcodeLink:
              "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
            codeforcesLink: "https://codeforces.com/problemset/problem/327/A",
            articleLink: "https://www.geeksforgeeks.org/two-pointer-technique/",
            level: "Easy",
          },
          {
            name: "3Sum",
            youtubeLink: "https://www.youtube.com/watch?v=example2",
            leetcodeLink: "https://leetcode.com/problems/3sum/",
            codeforcesLink: "https://codeforces.com/problemset/problem/1882/A",
            articleLink: "https://leetcode.com/problems/3sum/solution/",
            level: "Medium",
          },
        ],
      },
      {
        title: "Sliding Window",
        problems: [
          {
            name: "Maximum Subarray (Kadane)",
            youtubeLink: "https://www.youtube.com/watch?v=example3",
            leetcodeLink: "https://leetcode.com/problems/maximum-subarray/",
            codeforcesLink: "https://codeforces.com/problemset/problem/363/B",
            articleLink:
              "https://www.geeksforgeeks.org/largest-sum-contiguous-subarray/",
            level: "Easy",
          },
          {
            name: "Longest Substring Without Repeating Characters",
            youtubeLink: "https://www.youtube.com/watch?v=example5",
            leetcodeLink:
              "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
            codeforcesLink: "https://codeforces.com/problemset/problem/271/A",
            articleLink:
              "https://leetcode.com/problems/longest-substring-without-repeating-characters/solution/",
            level: "Medium",
          },
        ],
      },
    ],
  },
  {
    title: "Linked Lists",
    description: "Singly & doubly linked list problems",
    subtopics: [
      {
        title: "Basics",
        problems: [
          {
            name: "Reverse Linked List",
            youtubeLink: "https://www.youtube.com/watch?v=example4",
            leetcodeLink: "https://leetcode.com/problems/reverse-linked-list/",
            codeforcesLink: "https://codeforces.com/problemset/problem/25/A",
            articleLink: "https://www.geeksforgeeks.org/reverse-a-linked-list/",
            level: "Easy",
          },
          {
            name: "Detect Cycle in Linked List",
            youtubeLink: "https://www.youtube.com/watch?v=example6",
            leetcodeLink: "https://leetcode.com/problems/linked-list-cycle/",
            codeforcesLink: "https://codeforces.com/problemset/problem/510/A",
            articleLink:
              "https://www.geeksforgeeks.org/detect-loop-in-a-linked-list/",
            level: "Medium",
          },
        ],
      },
    ],
  },
  {
    title: "Strings",
    description: "String manipulation and pattern matching problems",
    subtopics: [
      {
        title: "Pattern Matching",
        problems: [
          {
            name: "Valid Palindrome",
            youtubeLink: "https://www.youtube.com/watch?v=example7",
            leetcodeLink: "https://leetcode.com/problems/valid-palindrome/",
            codeforcesLink: "https://codeforces.com/problemset/problem/58/A",
            articleLink:
              "https://leetcode.com/problems/valid-palindrome/solution/",
            level: "Easy",
          },
          {
            name: "Longest Palindromic Substring",
            youtubeLink: "https://www.youtube.com/watch?v=example8",
            leetcodeLink:
              "https://leetcode.com/problems/longest-palindromic-substring/",
            codeforcesLink: "https://codeforces.com/problemset/problem/17/A",
            articleLink:
              "https://www.geeksforgeeks.org/longest-palindrome-substring-set-1/",
            level: "Medium",
          },
        ],
      },
    ],
  },
  {
    title: "Dynamic Programming",
    description: "Classic DP problems",
    subtopics: [
      {
        title: "Classic Problems",
        problems: [
          {
            name: "Climbing Stairs",
            youtubeLink: "https://www.youtube.com/watch?v=example9",
            leetcodeLink: "https://leetcode.com/problems/climbing-stairs/",
            codeforcesLink: "https://codeforces.com/problemset/problem/466/A",
            articleLink:
              "https://leetcode.com/problems/climbing-stairs/solution/",
            level: "Easy",
          },
          {
            name: "Longest Increasing Subsequence",
            youtubeLink: "https://www.youtube.com/watch?v=example10",
            leetcodeLink:
              "https://leetcode.com/problems/longest-increasing-subsequence/",
            codeforcesLink: "https://codeforces.com/problemset/problem/678/C",
            articleLink:
              "https://www.geeksforgeeks.org/longest-increasing-subsequence-dp-3/",
            level: "Medium",
          },
          {
            name: "Edit Distance",
            youtubeLink: "https://www.youtube.com/watch?v=example11",
            leetcodeLink: "https://leetcode.com/problems/edit-distance/",
            codeforcesLink: "https://codeforces.com/problemset/problem/55/A",
            articleLink: "https://www.geeksforgeeks.org/edit-distance-dp-5/",
            level: "Hard",
          },
        ],
      },
    ],
  },
  {
    title: "Graphs",
    description: "Graph traversal and shortest paths",
    subtopics: [
      {
        title: "Graph Traversal",
        problems: [
          {
            name: "Number of Islands",
            youtubeLink: "https://www.youtube.com/watch?v=example12",
            leetcodeLink: "https://leetcode.com/problems/number-of-islands/",
            codeforcesLink: "https://codeforces.com/problemset/problem/1385/D",
            articleLink:
              "https://leetcode.com/problems/number-of-islands/solution/",
            level: "Medium",
          },
          {
            name: "Clone Graph",
            youtubeLink: "https://www.youtube.com/watch?v=example13",
            leetcodeLink: "https://leetcode.com/problems/clone-graph/",
            codeforcesLink: "https://codeforces.com/problemset/problem/510/C",
            articleLink:
              "https://www.geeksforgeeks.org/clone-an-undirected-graph/",
            level: "Medium",
          },
        ],
      },
      {
        title: "Shortest Paths",
        problems: [
          {
            name: "Dijkstra’s Algorithm",
            youtubeLink: "https://www.youtube.com/watch?v=example14",
            leetcodeLink: "",
            codeforcesLink: "https://codeforces.com/problemset/problem/20/C",
            articleLink:
              "https://www.geeksforgeeks.org/dijkstras-shortest-path-algorithm-greedy-algo-7/",
            level: "Hard",
          },
        ],
      },
    ],
  },
];

async function seed() {
  try {
    await connectDB();
    console.log("🌱 Seeding DB...");

    await Topic.deleteMany({});
    const created = await Topic.insertMany(data);
    console.log(`✅ Inserted ${created.length} topics`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding error:", err);
    process.exit(1);
  }
}

seed();
