# Trang 1 — Computer Architecture Overview

## What is computer architecture, and what are its main components?

Computer architecture is the design and structure of a computer system. It covers the functional units, the connections between them, and how they work together to execute instructions. The main components are the CPU (with the ALU, CU, and Registers), the memory system, I/O modules, and the system interconnections.

# Trang 4 — Computer Architecture vs. Computer Organization

## How does computer architecture differ from computer organization?

Computer architecture is the logical design; it answers what the system does, and includes the instruction set, data types, addressing modes, and I/O — it is visible to the programmer. Computer organization is the physical implementation; it answers how the system works, and includes the hardware units, circuits, control signals, and timing — it is largely hidden from the programmer. In short: architecture is the design idea, organization is the actual implementation.

# Trang 6 — The IPO-S Cycle

## What steps does the IPO-S cycle consist of?

Every computer works on the IPO-S cycle: Input, Processing, Output, and Storage. Data is fed into the computer at the Input step (for example, via the keyboard), the CPU processes the data, the result is shown to the user at the Output step (for example, on the screen), and the data is saved at the Storage step (for example, on an SSD) for later use.

# Trang 8 — CPU

## What parts does the CPU consist of, and what does it do?

The CPU (Central Processing Unit) is like the brain of the computer, and it consists of the ALU, the Control Unit, Registers, and Cache. The CPU executes instructions, controls all operations, and performs calculations — in other words, it controls and processes almost everything inside the computer.

# Trang 9 — ALU

## What operations does the ALU perform?

The ALU (arithmetic–logic unit) performs two groups of operations. The arithmetic group includes addition, subtraction, multiplication, and division; the logic group includes AND, OR, NOT, and comparison. The ALU takes data as input and returns the result as output.

# Trang 10 — Control Unit

## What are the functions of the Control Unit?

The Control Unit (CU) directs and coordinates all the computer's operations, like the manager of the CPU. The CU's functions include fetching instructions (Fetch), decoding instructions (Decode), controlling data flow, sending control signals, and managing execution; the CU controls the ALU, the memory, and the input/output devices.

# Trang 11 — Registers

## What are PC, IR, MAR, MDR, and ACC in the CPU used for?

These are registers — very small, very fast storage locations inside the CPU, used to temporarily hold data, addresses, and instructions. PC (Program Counter) holds the address of the next instruction, IR (Instruction Register) holds the current instruction, MAR (Memory Address Register) holds a memory address, MDR (Memory Data Register) holds data from memory, and ACC (Accumulator) holds intermediate results.

# Trang 13 — The Three Types of Bus

## How do the data bus, address bus, and control bus differ?

All three belong to the system bus, the communication pathway connecting the CPU, memory, and input/output devices. The data bus carries the actual data and is usually bidirectional; the address bus carries memory addresses and is usually unidirectional; the control bus carries control signals and manages operations. Each type of bus has a different role in computer communication.

# Trang 15 — Primary Memory and Secondary Memory

## How does primary memory differ from secondary memory?

Primary memory is accessed directly by the CPU, is faster, and is temporary or semi-permanent, with RAM and ROM as examples; it is used while working. Secondary memory is not accessed directly by the CPU, is slower, and stores data permanently, with HDD, SSD, and Pen Drive as examples; it is used for long-term storage.

# Trang 16 — RAM and ROM

## How does RAM differ from ROM?

RAM (Random Access Memory) is temporary, volatile memory, used to store running programs. ROM (Read Only Memory) is permanent, non-volatile memory, used to store the boot instructions. In short, RAM is temporary working memory, while ROM stores the boot instructions permanently.

# Trang 18 — Memory Hierarchy

## By what principle is the memory hierarchy organized?

Memory is arranged in a hierarchy pyramid: Registers at the top, then Cache, RAM, SSD/HDD, and at the bottom optical discs/cloud storage. The further down you go, the slower it gets, but the capacity increases and the cost per bit decreases. Faster memory is smaller and more expensive, while slower memory stores much more data.

# Trang 19 — The Instruction Cycle

## What steps does the CPU instruction cycle consist of?

The instruction cycle is the process the CPU uses to execute instructions, consisting of four steps repeated continuously. Fetch: the CPU takes the next instruction from memory; Decode: the CPU determines what the instruction means; Execute: the CPU performs the operation the instruction requires; Store Result: the CPU saves the result to memory or a register.
