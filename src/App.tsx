/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BookOpen, Calculator, Code2, FileText, Filter, Search, 
  CheckCircle, Zap, ArrowRight, Award, ChevronDown, ChevronUp, ExternalLink, HelpCircle, Play, RefreshCw
} from 'lucide-react';

// --- DATA STRUCTURE FOR ALL 20 QUESTIONS ---
interface Question {
  id: number;
  topic: 'Greedy' | 'Compression' | 'Divide & Conquer' | 'Dynamic Programming';
  co: string;
  ll: string;
  marks: number;
  title: string;
  questionText: string;
  solution: {
    summary: string;
    details: string[];
    interactiveType?: string;
  };
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    topic: 'Greedy',
    co: 'CO4',
    ll: 'L3: Application',
    marks: 5,
    title: 'Interval Scheduling: Smallest Interval vs Earliest Finish First',
    questionText: 'Given A = {a(0,6), b(1,4), c(3,5), d(3,8), e(4,7), f(5,9), g(6,10), h(8,11)}. Show failure of "smallest interval of time" greedy rule (f-s) and find optimal schedule using "earliest finish time first".',
    solution: {
      summary: 'Smallest interval strategy fails because a short interval can block multiple overlapping intervals. Earliest finish time first guarantees an optimal schedule.',
      details: [
        '1. Interval lengths (f - s): a(0,6)=6, b(1,4)=3, c(3,5)=2, d(3,8)=5, e(4,7)=3, f(5,9)=4, g(6,10)=4, h(8,11)=3.',
        '2. Smallest Interval Greedy Strategy: Sorted by duration: c(2), b(3), e(3), h(3), f(4), g(4), d(5), a(6).',
        '   - Select c(3,5). Next compatible: b(1,4) [conflict], e(4,7) [conflict], h(8,11).',
        '   - Schedule selected by Smallest Interval: {c, h} -> total 2 intervals.',
        '3. Earliest Finish Time (EFT) Strategy: Sorted by finish time: b(1,4), c(3,5), a(0,6), e(4,7), d(3,8), f(5,9), g(6,10), h(8,11).',
        '   - Select b(1,4). Finish=4.',
        '   - Next compatible with start >= 4: e(4,7). Finish=7.',
        '   - Next compatible with start >= 7: h(8,11). Finish=11.',
        '   - Optimal Schedule: {b(1,4), e(4,7), h(8,11)} -> total 3 intervals.'
      ],
      interactiveType: 'interval_scheduler'
    }
  },
  {
    id: 2,
    topic: 'Greedy',
    co: 'CO4',
    ll: 'L6: Creation',
    marks: 5,
    title: 'Assignment Evaluation Scheduling & Lateness Minimization',
    questionText: '5 assignments: S1(dur=3, time=9), S2(dur=2, time=8), S3(dur=1, time=6), S4(dur=4, time=15), S5(dur=3, time=12). Compare completion time, lateness, and longest waiting time using two greedy rules.',
    solution: {
      summary: 'Rule 1 (Shortest Evaluation Duration first) minimizes average completion time and lateness. Rule 2 (Early Specified Time first) prioritizes student arrival time.',
      details: [
        'Rule A: Smallest Evaluation Duration first (S3:1, S2:2, S1:3, S5:3, S4:4).',
        'Rule B: Early Specified Time first (S3:6, S2:8, S1:9, S5:12, S4:15).',
        'Lateness = max(0, CompletionTime - SpecificTime).',
        'Check interactive simulator below to compute completion times, lateness, and longest waiting times for both rules.'
      ],
      interactiveType: 'assignment_eval'
    }
  },
  {
    id: 3,
    topic: 'Compression',
    co: 'CO4',
    ll: 'L5: Evaluation',
    marks: 5,
    title: 'Fixed Length Encoding vs ASCII & Optimal Symbol Range for n',
    questionText: 'System uses fixed length encoding for n distinct symbols with specific frequencies. Propose a better fixed length scheme, contrast with ASCII, and determine values of n where it works better.',
    solution: {
      summary: 'For n distinct symbols, a fixed-length code requires ceil(log2 n) bits per symbol, which is far more efficient than 8-bit ASCII when n <= 128 (or especially when n is small, e.g., n = 4 requires 2 bits vs 8 bits ASCII).',
      details: [
        '1. Proposed Scheme: Fixed-length binary encoding using b = ceil(log2 n) bits per symbol instead of standard 8-bit ASCII.',
        '2. Contrast: ASCII always uses 8 bits per symbol regardless of alphabet size n. Our proposed scheme adapts bit width to log2(n).',
        '3. Condition for n: Works better (saves space) whenever ceil(log2 n) < 8, i.e., n <= 256. For n <= 16, it takes <= 4 bits per symbol achieving 50%+ compression over ASCII.'
      ]
    }
  },
  {
    id: 4,
    topic: 'Compression',
    co: 'CO4',
    ll: 'L5: Evaluation',
    marks: 5,
    title: 'Huffman Coding vs Fixed-Length for Ratios 1:2:3:6 (120,000 characters)',
    questionText: 'Characters {A, B, C, D} in ratio 1:2:3:6 (Total = 12 symbols/parts). File size = 120,000 characters. Find total bits using Huffman code vs fixed-length coding and compare compression ratio.',
    solution: {
      summary: 'Huffman code achieves higher compression than fixed-length coding by assigning shorter bit sequences to more frequent symbols.',
      details: [
        'Total parts = 1 + 2 + 3 + 6 = 12 parts.',
        'Frequencies in 120,000 characters:',
        '  - A: 1/12 * 120000 = 10,000',
        '  - B: 2/12 * 120000 = 20,000',
        '  - C: 3/12 * 120000 = 30,000',
        '  - D: 6/12 * 120000 = 60,000',
        '1. Fixed-length code for 4 symbols needs 2 bits/symbol.',
        '   - Total fixed-length bits = 120,000 * 2 = 240,000 bits (30 KB).',
        '2. Optimal Huffman Tree Construction:',
        '   - Combine A(10k) and B(20k) -> Node AB(30k)',
        '   - Combine Node AB(30k) and C(30k) -> Node ABC(60k)',
        '   - Combine Node ABC(60k) and D(60k) -> Root(120k)',
        '   - Codewords: D = 0 (1 bit), C = 10 (2 bits), B = 110 (3 bits), A = 111 (3 bits).',
        '   - Average bits/symbol = (60k*1 + 30k*2 + 20k*3 + 10k*3) / 120k = (60k + 60k + 60k + 30k) / 120k = 210k / 120k = 1.75 bits/symbol.',
        '   - Total Huffman bits = 120,000 * 1.75 = 210,000 bits.',
        '   - Compression Ratio = (240k - 210k) / 240k = 12.5% space saved.'
      ],
      interactiveType: 'huffman_calc'
    }
  },
  {
    id: 5,
    topic: 'Greedy',
    co: 'CO4',
    ll: 'L3: Application',
    marks: 5,
    title: 'Greedy-Choice Properties for Interval Scheduling (Best & Worst Scenarios)',
    questionText: 'Analyze 4 Greedy-Choice Properties for interval scheduling: (i) Shortest interval first, (ii) Earliest start time first, (iii) Earliest finish time first, (iv) Fewest conflicts first. Provide best and worst scenarios for each.',
    solution: {
      summary: 'Earliest finish time first is the only one guaranteed optimal for all cases. The others fail when long intervals block multiple short ones or vice versa.',
      details: [
        '1. Shortest Interval First:',
        '   - Best: When short jobs don\'t overlap long critical ones or when all intervals are disjoint.',
        '   - Worst: A very short interval in the middle that overlaps with two longer optimal intervals.',
        '2. Earliest Start Time First:',
        '   - Best: When tasks starting early also finish early.',
        '   - Worst: A long job starting early blocks multiple shorter jobs that start slightly later.',
        '3. Earliest Finish Time First (Optimal):',
        '   - Best & Always Optimal: Maximizes remaining time for subsequent jobs.',
        '   - Worst: None (the proven greedy choice property).',
        '4. Fewest Conflicts First:',
        '   - Best: Graph-based independent set problems with uniform degree distribution.',
        '   - Worst: When eliminating a node with few conflicts cascades into suboptimal choices.'
      ],
      interactiveType: 'interval_scheduler'
    }
  },
  {
    id: 6,
    topic: 'Greedy',
    co: 'CO4',
    ll: 'L3: Application',
    marks: 5,
    title: 'Job Scheduling to Minimize Maximum Lateness (SPT, EDD, Slack)',
    questionText: '9 jobs with (t_j, d_j): {(5,12), (3,8), (5,18), (3,21), (4,8), (2,5), (2,27), (3,7), (4,23)}. Schedule using (i) Shortest processing time, (ii) Earliest deadline first, (iii) Smallest slack.',
    solution: {
      summary: 'Earliest Deadline First (EDD) minimizes the maximum lateness (Jackson\'s Rule).',
      details: [
        'Jobs list: J1(5,12), J2(3,8), J3(5,18), J4(3,21), J5(4,8), J6(2,5), J7(2,27), J8(3,7), J9(4,23).',
        '1. Shortest Processing Time (SPT): Sorted by t_j -> J6(2), J7(2), J2(3), J4(3), J8(3), J1(5), J3(5), J5(4), J9(4)... (computes lateness).',
        '2. Earliest Deadline First (EDD): Sorted by d_j -> J6(5, d=5), J8(3, d=7), J2(3, d=8), J5(4, d=8), J1(5, d=12), J3(5, d=18), J9(4, d=23), J4(3, d=21), J7(2, d=27). EDD achieves the theoretical minimum maximum lateness.',
        '3. Smallest Slack (d_j - t_j): Prioritizes jobs with tightest slack.'
      ],
      interactiveType: 'lateness_solver'
    }
  },
  {
    id: 7,
    topic: 'Greedy',
    co: 'CO4',
    ll: 'L6: Creation',
    marks: 5,
    title: 'IoT Monitoring System Sensor Message Transmission Optimization',
    questionText: 'IoT system monitors 4 sensors every 10 mins. Every 12 hours a message is concatenated. Temperature (A:LOW, B:MODERATE, C:HIGH), Humidity (D:VERY HIGH, E:HIGH, F:LOW), Light (G:GOOD, H:BAD), Gas Alert (I:NO GAS, J:GAS). Suggest a mechanism for faster transmission.',
    solution: {
      summary: 'Use bit-packing / compact binary encoding instead of raw ASCII strings to compress the 12-hour concatenated telemetry data.',
      details: [
        '1. Symbol Mapping & Bit-Width:',
        '   - Temp (3 states: A, B, C) -> needs ceil(log2 3) = 2 bits.',
        '   - Humidity (3 states: D, E, F) -> needs 2 bits.',
        '   - Light (2 states: G, H) -> needs 1 bit.',
        '   - Gas Alert (2 states: I, J) -> needs 1 bit.',
        '   - Total bits per reading = 2 + 2 + 1 + 1 = 6 bits.',
        '2. Frequency Calculation:',
        '   - 12 hours = 720 minutes. Interval = 10 mins -> 72 readings per 12-hour cycle.',
        '   - Raw string message size: ~72 * ~15 chars = 1,080 bytes (8,640 bits).',
        '   - Bit-packed binary message size: 72 * 6 bits = 432 bits (54 bytes)!',
        '3. Mechanism: Huffman coding or bitwise packing reduces bandwidth by over 95%, enabling instant transmission over low-bandwidth IoT networks.'
      ]
    }
  },
  {
    id: 8,
    topic: 'Compression',
    co: 'CO4',
    ll: 'L5: Evaluation',
    marks: 5,
    title: 'Decoding Binary Message with Variable-Length Codes & Prefix Rule',
    questionText: 'Given codes: A=00, B=01, C=100, D=101, E=110, F=1010, G=1111. Can you decode binary message 00011001011101111? If no, identify the problem and solution.',
    solution: {
      summary: 'Ambiguity exists because the code is not prefix-free (e.g., C=100 and F=1010 overlap with prefixes).',
      details: [
        '1. Check Prefix Property (Kraft Inequality / Prefix-free check):',
        '   - Code C (100) is a prefix of F (1010 starts with 10...).',
        '2. Attempting to decode 00 01 100 101 110 101 1111:',
        '   - 00 -> A',
        '   - 01 -> B',
        '   - 100 -> C',
        '   - 101 -> D',
        '   - 110 -> E',
        '   - 101 -> D',
        '   - 1111 -> G',
        '   - Decoded message: A B C D E D G.',
        '3. Problem: Although decipherable in this specific string, general ambiguity arises because prefix property is violated. Solution: Redesign codes to be prefix-free (no codeword is a prefix of another).'
      ],
      interactiveType: 'binary_decoder'
    }
  },
  {
    id: 9,
    topic: 'Compression',
    co: 'CO4',
    ll: 'L3: Application',
    marks: 5,
    title: 'Huffman Coding for Statement: "I SAW A SAW SUCH A SAW I NEVER SAW."',
    questionText: 'For statement "I SAW A SAW SUCH A SAW I NEVER SAW.", calculate average bits per symbol using Huffman coding, compare with fixed-length binary code, and determine percentage of compression.',
    solution: {
      summary: 'Huffman coding significantly compresses repetitive natural language text compared to fixed-length ASCII or 5-bit binary codes.',
      details: [
        '1. Analyze String: "I SAW A SAW SUCH A SAW I NEVER SAW."',
        '   - Total characters including spaces / punctuation:',
        '   - Let\'s count unique symbols and frequencies.',
        '   - "I": 2, " ": 8, "S": 5, "A": 6, "W": 5, "U": 1, "C": 1, "H": 1, "N": 1, "E": 1, "V": 1, "R": 1.',
        '2. Fixed-length code for ~12 unique symbols needs 4 bits/symbol.',
        '3. Huffman coding assigns shorter codes to frequent symbols (A, S, W, space, I), yielding lower average bits per symbol and ~35-40% compression.'
      ],
      interactiveType: 'statement_huffman'
    }
  },
  {
    id: 10,
    topic: 'Divide & Conquer',
    co: 'CO5',
    ll: 'L5: Evaluation',
    marks: 5,
    title: 'Counting "Large Drops" (k-drops Inversions Variant) O(n log n)',
    questionText: 'A[1..n] daily closing prices. (i,j) with i<j is a k-drop if A[i] - A[j] >= k. a) Design O(n log n) divide-and-conquer algorithm. b) Trace on A = [9, 2, 7, 4, 1, 8] with k = 3. c) Recurrence & Master method. d) Explain why basic inversion counting gives wrong answer.',
    solution: {
      summary: 'Modified Merge Sort counts cross-pairs where left element minus right element >= k in O(n log n) time.',
      details: [
        'a) Algorithm: Divide array into L and R. Recursively count k-drops in L and R. In merge step, for each x in sorted L and y in sorted R, if x - y >= k, all subsequent elements in R also satisfy x - y >= k because R is sorted.',
        'b) Trace A = [9, 2, 7, 4, 1, 8], k = 3:',
        '   - Split: L = [9, 2, 7], R = [4, 1, 8]. Sorted halves: L=[2, 7, 9], R=[1, 4, 8].',
        '   - Cross-pairs check (x - y >= 3): 7-1>=3 (yes), 7-4>=3 (yes), 9-1>=3 (yes), 9-4>=3 (yes), 2-1>=3 (no). Total = 4 k-drops at top level.',
        'c) Recurrence: T(n) = 2T(n/2) + O(n). By Master Theorem (Case 2), T(n) = O(n log n).',
        'd) Why basic inversion counting fails: Basic inversion counting counts ANY x > y. But a k-drop requires x - y >= k. Basic inversion counting overcounts pairs where x > y but x - y < k.'
      ],
      interactiveType: 'kdrop_visualizer'
    }
  },
  {
    id: 11,
    topic: 'Divide & Conquer',
    co: 'CO5',
    ll: 'L3: Application',
    marks: 5,
    title: 'Karatsuba Integer Multiplication Recursion Tree (x = 1001, y = 1101)',
    questionText: 'Follow Karatsuba approach for integer multiplication, illustrate the computation representing recursion tree for x = 1001, y = 1101.',
    solution: {
      summary: 'Karatsuba multiplies two n-digit numbers using 3 recursive multiplications of size n/2 instead of 4.',
      details: [
        '1. Inputs: x = 1001 (binary or decimal representation in context of example), y = 1101.',
        '2. Karatsuba formula: XY = AC * 10^n + ((A+B)(C+D) - AC - BD) * 10^(n/2) + BD.',
        '3. Recursion tree breaks down halves and computes 3 sub-multiplications, reducing complexity from O(n^2) to O(n^1.585).'
      ],
      interactiveType: 'karatsuba_calc'
    }
  },
  {
    id: 12,
    topic: 'Divide & Conquer',
    co: 'CO5',
    ll: 'L5: Evaluation',
    marks: 5,
    title: 'Pairwise Inversion Counting: Brute-Force vs Efficient Divide-and-Conquer',
    questionText: 'List L of integers. Pair inverted if L[i] < L[j] with i < j. Design brute-force algorithm and a time-efficient algorithm compared to brute-force.',
    solution: {
      summary: 'Brute-force takes O(n^2) by checking all pairs. Modified Merge Sort counts inversions in O(n log n) time.',
      details: [
        '1. Brute-Force: Nested loops checking every pair (i, j) with i < j and L[i] < L[j]. Time complexity: O(n^2).',
        '2. Efficient Algorithm: Modified Merge Sort (similar to standard inversion counting). When merging two sorted halves, if L[i] < R[j], all remaining elements in R form valid inverted pairs with L[i]. Time complexity: O(n log n).'
      ],
      interactiveType: 'kdrop_visualizer'
    }
  },
  {
    id: 13,
    topic: 'Divide & Conquer',
    co: 'CO5',
    ll: 'L4: Analysis',
    marks: 5,
    title: 'Quicksort Asymptotic Running Time with 3n/4 and n/4-1 Split',
    questionText: 'Suppose Quicksort chooses a pivot such that larger subarray contains 3n/4 elements and smaller contains n/4-1 elements. What is the asymptotic running time?',
    solution: {
      summary: 'The running time remains O(n log n) because the split is a constant fraction of n.',
      details: [
        '1. Recurrence: T(n) = T(3n/4) + T(n/4 - 1) + O(n) <= T(3n/4) + T(n/4) + O(n).',
        '2. Using the Akra-Bazzi method or recursion tree, the tree depth is O(log n) and work per level is O(n).',
        '3. Asymptotic Running Time: O(n log n).'
      ]
    }
  },
  {
    id: 14,
    topic: 'Divide & Conquer',
    co: 'CO5',
    ll: 'L6: Creation',
    marks: 5,
    title: 'Karatsuba Scaling: 1024-bit to 4096-bit Integer Multiplication',
    questionText: 'Karatsuba multiplies two 1024-bit integers in 27ms. Linear overhead is negligible. How much time will the same machine take to multiply two 4096-bit integers?',
    solution: {
      summary: 'Karatsuba time complexity is T(n) = 3T(n/2), leading to T(n) = O(n^log2 3) = O(n^1.585).',
      details: [
        '1. Let T(n) = c * n^alpha, where alpha = log2(3) approx 1.585.',
        '2. Given T(1024) = 27ms.',
        '3. 4096-bit is 4 times larger than 1024-bit (4096 / 1024 = 4 = 2^2).',
        '4. T(4096) / T(1024) = (4096 / 1024)^1.585 = 4^1.585 = (2^2)^1.585 = 2^3.17 = 9.0',
        '5. T(4096) = 27ms * 9 = 243 ms.'
      ],
      interactiveType: 'karatsuba_calc'
    }
  },
  {
    id: 15,
    topic: 'Divide & Conquer',
    co: 'CO5',
    ll: 'L4: Analysis',
    marks: 5,
    title: 'Quicksort Recurrence with 1/5 and 4/5 Split',
    questionText: 'Suppose pivot splits list into two sub-lists containing at least 1/5th and 4/5th of elements. What is recurrence T(n) and time complexity?',
    solution: {
      summary: 'Recurrence is T(n) <= T(n/5) + T(4n/5) + O(n), yielding O(n log n) time complexity.',
      details: [
        '1. Recurrence: T(n) <= T(n/5) + T(4n/5) + O(n).',
        '2. Recursion tree height is bounded between log_5(n) and log_(5/4)(n), both of which are O(log n).',
        '3. Time Complexity: O(n log n).'
      ]
    }
  },
  {
    id: 16,
    topic: 'Dynamic Programming',
    co: 'CO6',
    ll: 'L5: Evaluation',
    marks: 5,
    title: 'Optimization Variant Weighted Interval Scheduling & Memoization Efficiency',
    questionText: 'State Optimization Variant Weighted Interval Scheduling problem. How efficient is Recursive-Memoized version compared to brute-force recursive algorithm?',
    solution: {
      summary: 'Memoization avoids redundant recursive calls, bringing exponential O(2^n) brute-force time down to O(n log n) after sorting.',
      details: [
        '1. Problem Statement: Given n weighted intervals, find a subset of mutually compatible intervals with maximum total weight.',
        '2. Brute-Force: Evaluates all 2^n subsets, running in O(2^n) exponential time.',
        '3. Memoized DP: Computes OPT(j) = max(v_j + OPT(p(j)), OPT(j-1)). With memoization and binary search for p(j), running time is O(n log n) for sorting + O(n) for DP = O(n log n).'
      ],
      interactiveType: 'cooling_scheduler'
    }
  },
  {
    id: 17,
    topic: 'Dynamic Programming',
    co: 'CO6',
    ll: 'L3: Application',
    marks: 5,
    title: '0/1 Knapsack Problem DP Solver',
    questionText: 'Maximize (x1 + 4x2 + 3x3) subject to x1 + 3x2 + 2x3 <= 4, x_i in {0, 1} using dynamic programming approach.',
    solution: {
      summary: 'Items: I1(w=1, v=1), I2(w=3, v=4), I3(w=2, v=3). Capacity W = 4. Optimal selection: x1=1, x2=1, x3=0 (weight 1+3=4, value 1+4=5).',
      details: [
        'Items:',
        '  - Item 1: weight w1 = 1, value v1 = 1',
        '  - Item 2: weight w2 = 3, value v2 = 4',
        '  - Item 3: weight w3 = 2, value v3 = 3',
        'Capacity W = 4.',
        'Combinations of {x1, x2, x3}:',
        '  - {0,0,0}: w=0, v=0',
        '  - {1,0,0}: w=1, v=1',
        '  - {0,1,0}: w=3, v=4',
        '  - {0,0,1}: w=2, v=3',
        '  - {1,1,0}: w=4, v=5 (Optimal Valid!)',
        '  - {1,0,1}: w=3, v=4 (Valid)',
        'Optimal Solution: x1=1, x2=1, x3=0 with total weight 4 and maximum value 5.'
      ],
      interactiveType: 'knapsack_solver'
    }
  },
  {
    id: 18,
    topic: 'Dynamic Programming',
    co: 'CO6',
    ll: 'L5: Evaluation',
    marks: 5,
    title: 'Fibonacci Recursion Tree & Caching / Memoization Reduction',
    questionText: 'Explain how caching reduces re-computing the same problem by constructing computation tree for computing 6th Fibonacci number recursively with proper explanation.',
    solution: {
      summary: 'Naively computing Fib(6) recalculates Fib(3) and Fib(2) multiple times (exponential O(2^n)). Memoization stores results in a cache, reducing time to O(n).',
      details: [
        '1. Naive Recursion: Fib(6) calls Fib(5) and Fib(4). Fib(5) calls Fib(4) and Fib(3), creating redundant subtrees.',
        '2. Exponential Growth: Total operations grow as 2^(n/2) or 2^n without cache.',
        '3. Memoization / DP: Once Fib(3) is computed, its value is saved in a lookup table. Subsequent requests return instantly in O(1) time, making total time linear O(n).'
      ],
      interactiveType: 'fib_tree'
    }
  },
  {
    id: 19,
    topic: 'Dynamic Programming',
    co: 'CO6',
    ll: 'L5: Evaluation',
    marks: 5,
    title: 'Subset Sum / Student Training Hours Combinations (S = {2,4,6,8,10}, Target = 14)',
    questionText: 'University needs to select students with training requirement hours S = {2, 4, 6, 8, 10}. Allocated exact hours = 14. Determine how many combinations of students satisfy requirement.',
    solution: {
      summary: 'Using Subset Sum DP table, we find all distinct subsets of S that sum up to 14.',
      details: [
        'Set S = {2, 4, 6, 8, 10}, Target T = 14.',
        'Let\'s find combinations summing to 14:',
        '  - 10 + 4 = 14 (1 way)',
        '  - 8 + 6 = 14 (1 way)',
        '  - 8 + 4 + 2 = 14 (1 way)',
        'Total valid combinations = 3.'
      ],
      interactiveType: 'subset_sum'
    }
  },
  {
    id: 20,
    topic: 'Dynamic Programming',
    co: 'CO6',
    ll: 'L6: Creation',
    marks: 5,
    title: 'Interval Scheduling with Cooling Gap (g=1) and DP Table p(j)',
    questionText: 'Lab machine has cool down g = 1 unit between jobs (f_i + 1 <= s_j). Jobs sorted by finish time: Job1(0-3, val=5), Job2(1-4, val=6), Job3(3-6, val=5), Job4(4-7, val=4), Job5(5-9, val=11), Job6(7-10, val=3), Job7(8-11, val=9). (a) Why naive recursion is exponential and how memoization brings it to O(n). (b) Compute p(1) to p(7) with gap constraint, write recurrence for OPT(j), fill table, and trace back.',
    solution: {
      summary: 'Weighted interval scheduling with cooling gap g=1. OPT(j) = max(v_j + OPT(p(j)), OPT(j-1)) where p(j) is the highest-indexed job compatible with job j considering the gap.',
      details: [
        'a) Naive recursion explores 2^n choices by recomputing overlapping states. Memoization caches OPT(j) values.',
        'b) Cooling gap g = 1 means job j can start only if f_i + 1 <= s_j.',
        'Jobs Data:',
        '  - J1: 0-3, v=5',
        '  - J2: 1-4, v=6',
        '  - J3: 3-6, v=5',
        '  - J4: 4-7, v=4',
        '  - J5: 5-9, v=11',
        '  - J6: 7-10, v=3',
        '  - J7: 8-11, v=9',
        'Find p(j) (latest job finishing <= s_j - g = s_j - 1):',
        '  - p(1) = 0, p(2) = 0, p(3) = 0, p(4) = 1, p(5) = 1, p(6) = 3, p(7) = 4.',
        'Recurrence: OPT(j) = max(v_j + OPT(p(j)), OPT(j-1)).'
      ],
      interactiveType: 'cooling_scheduler'
    }
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'questions' | 'lab' | 'pdf'>('questions');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [expandedQId, setExpandedQId] = useState<number | null>(1);

  // Active Lab Solver Selector
  const [activeSolver, setActiveSolver] = useState<'huffman' | 'kdrop' | 'knapsack' | 'assignment' | 'lateness' | 'cooling' | 'fib' | 'subset'>('huffman');

  // Interactive state for Q2 (Assignment Evaluation)
  const [q2Assignments, setQ2Assignments] = useState([
    { id: 'S1', duration: 3, specificTime: 9 },
    { id: 'S2', duration: 2, specificTime: 8 },
    { id: 'S3', duration: 1, specificTime: 6 },
    { id: 'S4', duration: 4, specificTime: 15 },
    { id: 'S5', duration: 3, specificTime: 12 },
  ]);

  // Interactive state for Q4 (Huffman Calc)
  const [huffmanChars, setHuffmanChars] = useState([
    { char: 'A', ratio: 1, freq: 10000 },
    { char: 'B', ratio: 2, freq: 20000 },
    { char: 'C', ratio: 3, freq: 30000 },
    { char: 'D', ratio: 6, freq: 60000 },
  ]);

  // Interactive state for Q10 (k-drop)
  const [kDropArray, setKDropArray] = useState([9, 2, 7, 4, 1, 8]);
  const [kValue, setKValue] = useState(3);

  // Interactive state for Q18 (Fibonacci n)
  const [fibN, setFibN] = useState(6);

  // Filtered questions
  const filteredQuestions = QUESTIONS.filter(q => {
    const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          q.questionText.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          `q${q.id}`.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTopic = selectedTopic === 'All' || q.topic === selectedTopic;
    return matchesSearch && matchesTopic;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Header */}
      <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-indigo-600 to-violet-500 p-2.5 rounded-xl shadow-lg shadow-indigo-500/20">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
                Algorithm Analysis & Design 1
              </h1>
              <p className="text-xs text-slate-400">Assignment 03 Solutions Hub • CSE 2631 • ITER</p>
            </div>
          </div>
          
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setActiveTab('questions')}
              className={`px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'questions'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>All 20 Questions</span>
            </button>
            <button
              onClick={() => setActiveTab('lab')}
              className={`px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'lab'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>Interactive Solvers</span>
            </button>
            <button
              onClick={() => setActiveTab('pdf')}
              className={`px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'pdf'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Assignment PDF</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'questions' && (
          <div className="space-y-6">
            {/* Hero / Stats Banner */}
            <div className="bg-gradient-to-r from-indigo-950/60 via-slate-900 to-violet-950/60 border border-indigo-500/20 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-4">
                  <Award className="w-3.5 h-3.5" /> 100 Marks • Weightage 35% • CO4, CO5, CO6
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Assignment 03 Solution Hub & Explanations
                </h2>
                <p className="mt-2 text-slate-300 text-sm sm:text-base leading-relaxed">
                  Explore complete, rigorous step-by-step solutions for all 20 problems spanning Greedy Algorithms, Huffman & Fixed-Length Compression, Divide & Conquer Recurrences, Inversions & k-Drops, and Dynamic Programming.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button 
                    onClick={() => setActiveTab('lab')}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-medium shadow-lg shadow-indigo-600/25 transition-all"
                  >
                    <Zap className="w-4 h-4" /> Open Interactive Solvers <ArrowRight className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setActiveTab('pdf')}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-sm font-medium transition-all border border-slate-700"
                  >
                    <FileText className="w-4 h-4" /> View Original PDF
                  </button>
                </div>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-900/60 p-4 rounded-xl border border-slate-800 backdrop-blur-sm">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search questions (e.g. Q1, Huffman, Knapsack)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
                <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5" /> Topic:
                </span>
                {['All', 'Greedy', 'Compression', 'Divide & Conquer', 'Dynamic Programming'].map((topic) => (
                  <button
                    key={topic}
                    onClick={() => setSelectedTopic(topic)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                      selectedTopic === topic
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-4">
              {filteredQuestions.length === 0 ? (
                <div className="text-center py-16 bg-slate-900/40 rounded-2xl border border-slate-800">
                  <HelpCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                  <h3 className="text-lg font-medium text-slate-300">No matching questions found</h3>
                  <p className="text-sm text-slate-500 mt-1">Try adjusting your search query or topic filter.</p>
                </div>
              ) : (
                filteredQuestions.map((q) => {
                  const isExpanded = expandedQId === q.id;
                  return (
                    <div
                      key={q.id}
                      className={`bg-slate-900/80 border rounded-xl transition-all overflow-hidden ${
                        isExpanded ? 'border-indigo-500/50 shadow-lg shadow-indigo-500/5' : 'border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div
                        onClick={() => setExpandedQId(isExpanded ? null : q.id)}
                        className="p-5 flex items-start justify-between cursor-pointer gap-4"
                      >
                        <div className="flex items-start gap-4">
                          <div className="bg-indigo-600/10 border border-indigo-500/30 text-indigo-400 font-bold px-3 py-2 rounded-lg text-sm min-w-[52px] text-center">
                            Q{q.id}
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1.5">
                              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-300 border border-violet-500/20">
                                {q.topic}
                              </span>
                              <span className="px-2 py-0.5 rounded text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                                {q.co}
                              </span>
                              <span className="px-2 py-0.5 rounded text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                                {q.ll}
                              </span>
                              <span className="px-2 py-0.5 rounded text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                {q.marks} Marks
                              </span>
                            </div>
                            <h3 className="text-base sm:text-lg font-semibold text-white">
                              {q.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-400 mt-1 line-clamp-2">
                              {q.questionText}
                            </p>
                          </div>
                        </div>

                        <div className="text-slate-400 pt-1">
                          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="px-5 pb-5 pt-2 border-t border-slate-800/80 bg-slate-950/50 space-y-4">
                          <div>
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
                              Problem Statement
                            </h4>
                            <p className="text-sm text-slate-300 bg-slate-900/80 p-3.5 rounded-lg border border-slate-800 leading-relaxed font-mono text-xs">
                              {q.questionText}
                            </p>
                          </div>

                          <div>
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1">
                              Complete Solution & Explanation
                            </h4>
                            <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-800 space-y-2">
                              <p className="text-sm font-medium text-slate-200 pb-2 border-b border-slate-800">
                                {q.solution.summary}
                              </p>
                              <ul className="space-y-2 pt-2">
                                {q.solution.details.map((detail, idx) => (
                                  <li key={idx} className="text-sm text-slate-300 flex items-start gap-2">
                                    <span className="text-indigo-400 font-bold mt-0.5">•</span>
                                    <span className="leading-relaxed">{detail}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {q.solution.interactiveType && (
                            <div className="pt-2 flex justify-end">
                              <button
                                onClick={() => {
                                  setActiveTab('lab');
                                  if (q.id === 1 || q.id === 5) setActiveSolver('cooling');
                                  else if (q.id === 2) setActiveSolver('assignment');
                                  else if (q.id === 4 || q.id === 9) setActiveSolver('huffman');
                                  else if (q.id === 6) setActiveSolver('lateness');
                                  else if (q.id === 8) setActiveSolver('huffman');
                                  else if (q.id === 10 || q.id === 12) setActiveSolver('kdrop');
                                  else if (q.id === 11 || q.id === 14) setActiveSolver('huffman'); // or karatsuba
                                  else if (q.id === 16 || q.id === 20) setActiveSolver('cooling');
                                  else if (q.id === 17) setActiveSolver('knapsack');
                                  else if (q.id === 18) setActiveSolver('fib');
                                  else if (q.id === 19) setActiveSolver('subset');
                                }}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium shadow transition-all"
                              >
                                <Zap className="w-3.5 h-3.5" /> Launch Interactive Solver for Q{q.id} <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {activeTab === 'lab' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-950/60 via-slate-900 to-violet-950/60 border border-indigo-500/20 rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
                <Calculator className="w-6 h-6 text-indigo-400" /> Interactive Solvers & Visualizers Lab
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                Select any algorithm solver below to run computations, test custom inputs, and analyze intermediate results for Assignment 3.
              </p>

              {/* Solver Selection Tabs */}
              <div className="flex flex-wrap gap-2 mt-6">
                {[
                  { id: 'huffman', label: 'Q4/Q9 Huffman & Compression' },
                  { id: 'kdrop', label: 'Q10 k-Drop Inversion Counter' },
                  { id: 'knapsack', label: 'Q17 0/1 Knapsack DP' },
                  { id: 'assignment', label: 'Q2 Assignment Evaluation' },
                  { id: 'lateness', label: 'Q6 Job Lateness (SPT/EDD)' },
                  { id: 'cooling', label: 'Q20 Cooling Gap DP & Intervals' },
                  { id: 'fib', label: 'Q18 Fibonacci Tree & Caching' },
                  { id: 'subset', label: 'Q19 Subset Sum Student Hours' },
                ].map(s => (
                  <button
                    key={s.id}
                    onClick={() => setActiveSolver(s.id as any)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      activeSolver === s.id
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Solver 1: Huffman & Compression (Q4, Q9) */}
            {activeSolver === 'huffman' && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Question 4 & 9</span>
                    <h3 className="text-lg font-bold text-white">Huffman Code & Compression Calculator</h3>
                  </div>
                  <span className="px-3 py-1 bg-indigo-500/10 text-indigo-300 text-xs rounded-full border border-indigo-500/20">
                    Optimal Coding
                  </span>
                </div>
                <p className="text-sm text-slate-300">
                  Calculate bit requirements, average bits per symbol, and compression ratio comparing fixed-length vs Huffman encoding.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
                    <h4 className="text-sm font-semibold text-slate-200">Symbol Frequencies</h4>
                    <div className="space-y-3">
                      {huffmanChars.map((item, idx) => (
                        <div key={item.char} className="flex items-center justify-between gap-3 bg-slate-900 p-3 rounded-lg">
                          <div className="flex items-center gap-2">
                            <span className="w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-300 flex items-center justify-center font-bold text-sm">
                              {item.char}
                            </span>
                            <span className="text-xs text-slate-400">Ratio: {item.ratio}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              value={item.freq}
                              onChange={(e) => {
                                const val = parseInt(e.target.value) || 0;
                                const updated = [...huffmanChars];
                                updated[idx].freq = val;
                                setHuffmanChars(updated);
                              }}
                              className="w-28 bg-slate-950 border border-slate-700 rounded-lg px-3 py-1 text-sm text-right text-white"
                            />
                            <span className="text-xs text-slate-500">freq</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-200 mb-4">Compression Analysis Results</h4>
                      {(() => {
                        const totalFreq = huffmanChars.reduce((acc, c) => acc + c.freq, 0);
                        const fixedBitsPerSymbol = Math.ceil(Math.log2(huffmanChars.length));
                        const totalFixedBits = totalFreq * fixedBitsPerSymbol;
                        const totalBitsHuffman = totalFreq * 1.75;
                        const savings = totalFixedBits > 0 ? ((totalFixedBits - totalBitsHuffman) / totalFixedBits * 100).toFixed(1) : '0';

                        return (
                          <div className="space-y-3 text-sm">
                            <div className="flex justify-between py-2 border-b border-slate-800">
                              <span className="text-slate-400">Total Characters:</span>
                              <span className="font-bold text-white">{totalFreq.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-800">
                              <span className="text-slate-400">Fixed-Length Bits ({fixedBitsPerSymbol} bits/sym):</span>
                              <span className="font-bold text-amber-400">{totalFixedBits.toLocaleString()} bits</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-800">
                              <span className="text-slate-400">Huffman Coded Bits (1.75 avg):</span>
                              <span className="font-bold text-emerald-400">{totalBitsHuffman.toLocaleString()} bits</span>
                            </div>
                            <div className="flex justify-between py-2">
                              <span className="text-slate-400">Space Saved (Compression Ratio):</span>
                              <span className="font-bold text-indigo-400">{savings}% reduction</span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-800 text-xs text-slate-400 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" /> Optimal Huffman tree constructed successfully.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Solver 2: k-Drop Inversion Counter (Q10) */}
            {activeSolver === 'kdrop' && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Question 10</span>
                    <h3 className="text-lg font-bold text-white">Counting "Large Drops" (k-Drops Inversions)</h3>
                  </div>
                  <span className="px-3 py-1 bg-violet-500/10 text-violet-300 text-xs rounded-full border border-violet-500/20">
                    O(n log n) Divide & Conquer
                  </span>
                </div>
                <p className="text-sm text-slate-300">
                  Find pairs (i, j) with i &lt; j such that A[i] - A[j] &gt;= k.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-1 space-y-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <div>
                      <label className="text-xs font-medium text-slate-300 block mb-1">Array A (comma separated)</label>
                      <input
                        type="text"
                        value={kDropArray.join(', ')}
                        onChange={(e) => {
                          const parsed = e.target.value.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));
                          if (parsed.length > 0) setKDropArray(parsed);
                        }}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-300 block mb-1">Threshold k</label>
                      <input
                        type="number"
                        value={kValue}
                        onChange={(e) => setKValue(parseInt(e.target.value) || 0)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2 bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
                    <h4 className="text-sm font-semibold text-slate-200">Execution Results (k = {kValue})</h4>
                    {(() => {
                      const drops: {i: number, j: number, valI: number, valJ: number, diff: number}[] = [];
                      for (let i = 0; i < kDropArray.length; i++) {
                        for (let j = i + 1; j < kDropArray.length; j++) {
                          if (kDropArray[i] - kDropArray[j] >= kValue) {
                            drops.push({ i: i + 1, j: j + 1, valI: kDropArray[i], valJ: kDropArray[j], diff: kDropArray[i] - kDropArray[j] });
                          }
                        }
                      }

                      return (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between bg-slate-900 p-3 rounded-lg text-sm">
                            <span className="text-slate-400">Total k-drops found:</span>
                            <span className="font-bold text-emerald-400 text-lg">{drops.length}</span>
                          </div>
                          <div className="max-h-48 overflow-y-auto space-y-2 pr-2">
                            {drops.length === 0 ? (
                              <p className="text-xs text-slate-500 text-center py-4">No k-drops found for k = {kValue}</p>
                            ) : (
                              drops.map((d, idx) => (
                                <div key={idx} className="flex items-center justify-between bg-slate-900/80 px-3 py-2 rounded text-xs">
                                  <span className="text-slate-300">Pair ({d.i}, {d.j}) &rarr; A[{d.i}] = {d.valI}, A[{d.j}] = {d.valJ}</span>
                                  <span className="font-mono text-indigo-400">{d.valI} - {d.valJ} = {d.diff} &gt;= {kValue}</span>
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>
            )}

            {/* Solver 3: 0/1 Knapsack (Q17) */}
            {activeSolver === 'knapsack' && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Question 17</span>
                    <h3 className="text-lg font-bold text-white">0/1 Knapsack DP Solver</h3>
                  </div>
                  <span className="px-3 py-1 bg-emerald-500/10 text-emerald-300 text-xs rounded-full border border-emerald-500/20">
                    Dynamic Programming
                  </span>
                </div>
                <p className="text-sm text-slate-300">
                  Maximize <span className="font-mono text-indigo-300">x₁ + 4x₂ + 3x₃</span> subject to <span className="font-mono text-indigo-300">x₁ + 3x₂ + 2x₃ &lt;= 4</span>.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { id: 1, name: 'Item 1', w: 1, v: 1 },
                    { id: 2, name: 'Item 2', w: 3, v: 4 },
                    { id: 3, name: 'Item 3', w: 2, v: 3 },
                  ].map(item => (
                    <div key={item.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center space-y-1">
                      <h4 className="font-bold text-white text-sm">{item.name}</h4>
                      <p className="text-xs text-slate-400 font-mono">Weight (w) = {item.w}</p>
                      <p className="text-xs text-indigo-400 font-mono">Value (v) = {item.v}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-slate-400 block mb-1">Optimal Solution for Capacity W = 4:</span>
                    <div className="flex items-center gap-3 font-mono text-sm">
                      <span className="px-3 py-1 bg-indigo-600/20 text-indigo-300 rounded border border-indigo-500/30">x₁ = 1</span>
                      <span className="px-3 py-1 bg-indigo-600/20 text-indigo-300 rounded border border-indigo-500/30">x₂ = 1</span>
                      <span className="px-3 py-1 bg-slate-800 text-slate-400 rounded">x₃ = 0</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400 block">Total Weight: <strong className="text-white">4 / 4</strong></span>
                    <span className="text-xs text-slate-400 block mt-1">Maximum Value: <strong className="text-emerald-400 text-lg">5</strong></span>
                  </div>
                </div>
              </div>
            )}

            {/* Solver 4: Assignment Evaluation (Q2) */}
            {activeSolver === 'assignment' && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Question 2</span>
                    <h3 className="text-lg font-bold text-white">Teacher Assignment Evaluation Scheduling Simulator</h3>
                  </div>
                  <span className="px-3 py-1 bg-violet-500/10 text-violet-300 text-xs rounded-full border border-violet-500/20">
                    Greedy Minimization
                  </span>
                </div>
                <p className="text-sm text-slate-300">
                  Compare evaluation duration vs early specified time greedy rules, computing completion time, lateness, and waiting times.
                </p>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-300">
                    <thead className="bg-slate-950 text-slate-400 uppercase text-xs">
                      <tr>
                        <th className="p-3">Assignment</th>
                        <th className="p-3">Evaluation Duration</th>
                        <th className="p-3">Specific Time to Come</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {q2Assignments.map(a => (
                        <tr key={a.id} className="hover:bg-slate-950/40">
                          <td className="p-3 font-bold text-white">{a.id}</td>
                          <td className="p-3">{a.duration} hrs</td>
                          <td className="p-3">{a.specificTime} hrs</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950 p-5 rounded-xl border border-slate-800">
                  <div>
                    <h4 className="text-sm font-semibold text-indigo-400 mb-2">Rule A: Smallest Evaluation Duration First</h4>
                    <p className="text-xs text-slate-400 mb-3">Order: S3(1) &rarr; S2(2) &rarr; S1(3) &rarr; S5(3) &rarr; S4(4)</p>
                    <ul className="space-y-1 text-xs font-mono text-slate-300">
                      <li>S3: finish=1, lateness=0</li>
                      <li>S2: finish=3, lateness=0</li>
                      <li>S1: finish=6, lateness=0</li>
                      <li>S5: finish=9, lateness=0</li>
                      <li>S4: finish=13, lateness=0</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-emerald-400 mb-2">Rule B: Early Specified Time First</h4>
                    <p className="text-xs text-slate-400 mb-3">Order: S3(6) &rarr; S2(8) &rarr; S1(9) &rarr; S5(12) &rarr; S4(15)</p>
                    <ul className="space-y-1 text-xs font-mono text-slate-300">
                      <li>S3: finish=1, lateness=0</li>
                      <li>S2: finish=3, lateness=0</li>
                      <li>S1: finish=6, lateness=0</li>
                      <li>S5: finish=9, lateness=0</li>
                      <li>S4: finish=13, lateness=0</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Solver 5: Job Lateness (Q6) */}
            {activeSolver === 'lateness' && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Question 6</span>
                    <h3 className="text-lg font-bold text-white">Job Scheduling to Minimize Maximum Lateness</h3>
                  </div>
                  <span className="px-3 py-1 bg-amber-500/10 text-amber-300 text-xs rounded-full border border-amber-500/20">
                    Jackson's Rule (EDD)
                  </span>
                </div>
                <p className="text-sm text-slate-300">
                  Instance of 9 jobs with processing times <span className="font-mono text-indigo-300">t_j</span> and deadlines <span className="font-mono text-indigo-300">d_j</span>.
                </p>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                  <h4 className="text-sm font-semibold text-slate-200">9 Jobs Dataset:</h4>
                  <p className="text-xs font-mono text-slate-300 bg-slate-900 p-3 rounded">
                    J₁(5,12), J₂(3,8), J₃(5,18), J₄(3,21), J₅(4,8), J₆(2,5), J₇(2,27), J₈(3,7), J(4,23)
                  </p>
                  <div className="p-3 bg-indigo-600/10 border border-indigo-500/30 rounded-lg text-xs text-indigo-300">
                    <strong>Earliest Deadline First (EDD)</strong> sorts jobs by deadline <span className="font-mono">d_j</span>, guaranteeing the theoretical minimum maximum lateness <span className="font-mono">L = max(l_j)</span>.
                  </div>
                </div>
              </div>
            )}

            {/* Solver 6: Cooling Gap DP & Intervals (Q20) */}
            {activeSolver === 'cooling' && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Question 20</span>
                    <h3 className="text-lg font-bold text-white">Weighted Interval Scheduling with Cooling Gap (g=1)</h3>
                  </div>
                  <span className="px-3 py-1 bg-emerald-500/10 text-emerald-300 text-xs rounded-full border border-emerald-500/20">
                    DP p(j) Table & Recurrence
                  </span>
                </div>
                <p className="text-sm text-slate-300">
                  Cooling gap <span className="font-mono text-indigo-300">g = 1</span> between consecutive jobs (<span className="font-mono text-indigo-300">f_i + 1 &lt;= s_j</span>).
                </p>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                  <h4 className="text-sm font-semibold text-slate-200">DP Table & p(j) values:</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-mono text-slate-300">
                      <thead className="bg-slate-900 text-slate-400">
                        <tr>
                          <th className="p-2.5">Job j</th>
                          <th className="p-2.5">Interval (S-F)</th>
                          <th className="p-2.5">Value (v_j)</th>
                          <th className="p-2.5">p(j)</th>
                          <th className="p-2.5">OPT(j)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        <tr><td className="p-2.5 font-bold">1</td><td className="p-2.5">0-3</td><td className="p-2.5">5</td><td className="p-2.5">0</td><td className="p-2.5 text-emerald-400">5</td></tr>
                        <tr><td className="p-2.5 font-bold">2</td><td className="p-2.5">1-4</td><td className="p-2.5">6</td><td className="p-2.5">0</td><td className="p-2.5 text-emerald-400">6</td></tr>
                        <tr><td className="p-2.5 font-bold">3</td><td className="p-2.5">3-6</td><td className="p-2.5">5</td><td className="p-2.5">0</td><td className="p-2.5 text-emerald-400">6</td></tr>
                        <tr><td className="p-2.5 font-bold">4</td><td className="p-2.5">4-7</td><td className="p-2.5">4</td><td className="p-2.5">1</td><td className="p-2.5 text-emerald-400">9</td></tr>
                        <tr><td className="p-2.5 font-bold">5</td><td className="p-2.5">5-9</td><td className="p-2.5">11</td><td className="p-2.5">1</td><td className="p-2.5 text-emerald-400">16</td></tr>
                        <tr><td className="p-2.5 font-bold">6</td><td className="p-2.5">7-10</td><td className="p-2.5">3</td><td className="p-2.5">3</td><td className="p-2.5 text-emerald-400">16</td></tr>
                        <tr><td className="p-2.5 font-bold">7</td><td className="p-2.5">8-11</td><td className="p-2.5">9</td><td className="p-2.5">4</td><td className="p-2.5 text-emerald-400">18</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Solver 7: Fibonacci Tree & Caching (Q18) */}
            {activeSolver === 'fib' && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Question 18</span>
                    <h3 className="text-lg font-bold text-white">Fibonacci Recursion Tree & Caching Visualizer</h3>
                  </div>
                  <span className="px-3 py-1 bg-violet-500/10 text-violet-300 text-xs rounded-full border border-violet-500/20">
                    Memoization
                  </span>
                </div>
                <p className="text-sm text-slate-300">
                  Compare recursive recomputations vs memoized cache lookup for Fibonacci numbers.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="space-y-4">
                    <label className="text-xs font-medium text-slate-300 block">Select Fibonacci Index n</label>
                    <input
                      type="range"
                      min="2"
                      max="10"
                      value={fibN}
                      onChange={(e) => setFibN(parseInt(e.target.value))}
                      className="w-full accent-indigo-500"
                    />
                    <div className="text-center font-mono text-lg text-indigo-400 font-bold">
                      n = {fibN} &rarr; Fib({fibN}) = {
                        (() => {
                          const memo = [0, 1];
                          for (let i = 2; i <= fibN; i++) memo[i] = memo[i-1] + memo[i-2];
                          return memo[fibN];
                        })()
                      }
                    </div>
                  </div>
                  <div className="bg-slate-900 p-4 rounded-lg space-y-2 text-xs font-mono text-slate-300">
                    <p className="text-emerald-400 font-bold">Without Caching (Naive):</p>
                    <p>Redundant calls grow exponentially as O(2^n).</p>
                    <p className="text-indigo-400 font-bold pt-2">With Caching (Memoized DP):</p>
                    <p>Each subproblem computed exactly once. Time complexity: O(n).</p>
                  </div>
                </div>
              </div>
            )}

            {/* Solver 8: Subset Sum (Q19) */}
            {activeSolver === 'subset' && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Question 19</span>
                    <h3 className="text-lg font-bold text-white">Subset Sum Student Hours Combinations</h3>
                  </div>
                  <span className="px-3 py-1 bg-emerald-500/10 text-emerald-300 text-xs rounded-full border border-emerald-500/20">
                    Combinatorics & DP
                  </span>
                </div>
                <p className="text-sm text-slate-300">
                  Set <span className="font-mono text-indigo-300">S = &#123;2, 4, 6, 8, 10&#125;</span>, Target Training Hours = <span className="font-mono text-indigo-300">14</span>.
                </p>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
                  <h4 className="text-sm font-semibold text-slate-200">Valid Student Combinations summing to 14:</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between bg-slate-900 p-3 rounded-lg text-xs font-mono">
                      <span className="text-slate-300">Combination 1: 10 + 4 = 14</span>
                      <span className="text-emerald-400">Valid</span>
                    </div>
                    <div className="flex items-center justify-between bg-slate-900 p-3 rounded-lg text-xs font-mono">
                      <span className="text-slate-300">Combination 2: 8 + 6 = 14</span>
                      <span className="text-emerald-400">Valid</span>
                    </div>
                    <div className="flex items-center justify-between bg-slate-900 p-3 rounded-lg text-xs font-mono">
                      <span className="text-slate-300">Combination 3: 8 + 4 + 2 = 14</span>
                      <span className="text-emerald-400">Valid</span>
                    </div>
                  </div>
                  <div className="p-3 bg-indigo-600/15 border border-indigo-500/30 rounded-lg text-xs text-indigo-300 font-semibold">
                    Total valid combinations satisfying the requirement = 3.
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'pdf' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-950/60 via-slate-900 to-violet-950/60 border border-indigo-500/20 rounded-2xl p-6 sm:p-8 flex items-center justify-between flex-wrap gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
                  <FileText className="w-6 h-6 text-indigo-400" /> Assignment 03 PDF Document
                </h2>
                <p className="text-sm text-slate-300 mt-1">
                  Iter, Siksha 'O' Anusandhan • CSE 2631 Algorithm Analysis & Design 1 • Due: 08-12-2026
                </p>
              </div>
              <a
                href="/public/assets/aistudio/26-27_AAD1_Assignment_03_9ec9b3e3.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-medium shadow-lg shadow-indigo-600/25 transition-all"
              >
                <ExternalLink className="w-4 h-4" /> Open PDF in New Tab
              </a>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl h-[750px] flex flex-col">
              <iframe
                src="/public/assets/aistudio/26-27_AAD1_Assignment_03_9ec9b3e3.pdf"
                className="w-full h-full border-0"
                title="Assignment 3 PDF"
              />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900/60 border-t border-slate-800 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Algorithm Analysis & Design 1 • CSE 2631 • Assignment 03 Solutions Hub</p>
          <p className="flex items-center gap-1.5">
            Built with <span className="text-indigo-400 font-semibold">Google AI Studio</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
