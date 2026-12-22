# Trang 5 — Instruction Formats and Types

## What main parts does an instruction consist of, and how are instructions classified?

An instruction is a command given to the CPU to perform a specific operation, consisting of two main parts: the OPCODE (operation code), which specifies the operation to be performed, and the OPERAND, which is the data, address, or register the operation is performed on; the layout of the bits in an instruction is called its format. By operation, instructions are classified into groups such as Data Transfer (for example MOV), Arithmetic (for example ADD), Logical (for example AND), Control Transfer (for example JMP), Input/Output (for example IN), Stack (for example PUSH), and Machine Control (for example HLT to halt program execution).

# Trang 6 — Addressing Modes

## What is an Addressing Mode and how is the effective address (EA) understood?

An Addressing Mode is the method an instruction uses to specify the location of its operand; it tells the CPU how to find the actual data or the effective address needed for the operation. The EA is the actual memory location where the operand is found: with Direct, the EA equals the address written in the instruction itself; with Register Indirect, the EA is the contents of the register; and with Indexed, the EA equals the base address plus the contents of the index register. Different addressing modes provide flexibility, help reduce instruction size, and choosing the right mode can improve code performance.

# Trang 7 — Memory Organization

## If memory has 2^n locations, how many address lines does it need? Give an example.

If memory has 2^n locations, it needs n address lines. For example, memory with 1024 words (i.e. 2^10) needs 10 address lines, from A0 to A9; similarly, 16 words need 4 lines, 256 words need 8 lines, and 4096 words need 12 address lines. Memory is organized as an array of words, each cell (word) has a unique binary address, and the CPU can read from or write to any location.

# Trang 8 — Cache Memory and Memory Hierarchy

## How do Cache Hit and Cache Miss differ, and how is AMAT calculated?

When the CPU requests data, if the data is already in the cache, that is a Cache Hit and the access is fast. If the data is not in the cache, that is a Cache Miss: the required block is loaded from main memory into the cache (replacing another block if necessary) and only then is the data sent to the CPU. The average memory access time is calculated with the formula AMAT = (h × Hit Time) + (m × Miss Penalty), where h is the Hit Ratio (number of Hits over total accesses), m is the Miss Ratio, equal to 1 − h, Hit Time is the time to access the cache, and Miss Penalty is the time to load data from main memory.

# Trang 9 — Input/Output Organization

## How do the three I/O data transfer methods differ?

Programmed I/O: the CPU issues an I/O command and then waits (polls) until the operation completes — simple and easy to implement, but the CPU sits idle during I/O. Interrupt Driven I/O: the CPU starts the I/O and then continues executing other tasks, and the I/O device interrupts the CPU when it finishes — better CPU utilization, but with interrupt handling overhead. DMA (Direct Memory Access): data is transferred directly between the I/O device and memory without CPU intervention — high speed and minimal CPU involvement, but more complex hardware.

# Trang 10 — System Bus and Bus Architecture

## What does the width of the Address Bus determine? Give an example.

The width of the Address Bus (m bits) determines the maximum number of memory addresses the CPU can address, equal to 2^m locations. For example, if the address bus has 20 lines, the CPU can address 2^20 locations, equivalent to 1 MB when each location is 1 byte. Meanwhile, the width of the Data Bus (n bits) is the amount of data that can be transferred at one time — the wider the bus, the more data transferred per clock cycle and the higher the performance; and bus bandwidth equals width times speed (Bandwidth = Width × Speed).

# Trang 11 — Pipelining

## What is Pipelining and how is its speedup calculated?

Pipelining is a technique that increases the CPU's instruction throughput by dividing instruction execution into a sequence of stages, like an assembly line, so that multiple instructions overlap in different stages at the same time; for example, a 5-stage pipeline consists of IF, ID, EX, MEM, and WB. With k stages, each stage taking time t, and n instructions: the time without pipelining is n × k × t, the time with pipelining is (k − 1 + n) × t, so Speedup = (n × k)/(k + n − 1) ≈ k when n is large. Note that pipelining increases throughput, not the latency of an individual instruction.

## What types of Pipeline Hazards are there and how are they handled?

There are three types of hazards. Structural Hazard: two stages need the same hardware at the same time, handled by using separate instruction memory and data memory. Data Hazard: an instruction depends on the result of a previous instruction (for example RAW – Read After Write), handled by Forwarding or Stalling (inserting bubbles). Control Hazard: the next instruction depends on the outcome of a branch/jump, handled by Branch Prediction, Stalling, or Flush. Hazards are the main reason a pipeline does not achieve its ideal speedup.

# Trang 12 — RISC and CISC

## What are the main differences between RISC and CISC?

RISC (Reduced Instruction Set Computer) uses a small, simple instruction set, fixed instruction length (for example 32 bits), few addressing modes, most instructions execute in 1 clock cycle, a simple Control Unit, many general-purpose registers, and a Load/Store architecture (only LOAD and STORE access memory); examples: ARM, MIPS, RISC-V. CISC (Complex Instruction Set Computer) uses a large, complex instruction set, variable instruction length, many addressing modes, an instruction can take many cycles, a complex microprogrammed Control Unit, fewer general-purpose registers, and many instructions can access memory directly; examples: x86, x86-64, VAX. The core trade-off is that RISC needs more instructions for the same task, so code size is larger, while CISC uses fewer instructions but each instruction is slower and more complex.

# Trang 13 — Parallel Processing

## Which architectures does Flynn's classification include?

Flynn's classification includes four parallel processing architectures. SISD (Single Instruction, Single Data) is the traditional single-processor system; SIMD (Single Instruction, Multiple Data) applies the same instruction to many different data items simultaneously; MISD (Multiple Instruction, Single Data) is rarely used; and MIMD (Multiple Instruction, Multiple Data) is the most general and most widely used architecture. Parallel processing is applied in multi-core CPUs, GPUs, servers and cloud computing, AI/Machine Learning, and scientific simulation.

# Trang 14 — Calculation Exercises and Performance Formulas

## What does Amdahl's Law state? Give a speedup calculation example.

Amdahl's Law gives the speedup when improving part of a program: S = 1 / [(1 − P) + P/N], where P is the portion of the program that can be improved (parallelized), N is the number of processors, and (1 − P) is the portion that still runs sequentially. The example in the document: 80% of the program can be parallelized (P = 0,8) with 4 processors (N = 4), giving S = 1 / [0,2 + 0,8/4] = 1 / 0,4 = 2,5. The same page also has the formulas CPU Time = Instruction Count × CPI × Clock Cycle Time and MIPS = Instruction Count / (CPU Time × 10^6).

# Trang 15 — Interview Questions and Cheat Sheet

## How do SRAM and DRAM differ?

SRAM is faster, does not need refresh, and is more expensive, so it is used for cache. DRAM is slower, needs periodic refresh, and is cheaper, so it is used for main memory. This is one of the important interview questions listed on the last page of the handbook.
