// Videos of each topic. tier: main = 5 Minutes Engineering, extra = Engineering Funda, alt = other teachers. oneshot = one long revision video.
// Times come only from YouTube chapters or captions. "none" = no chapters and no captions, so the whole video.
window.VIDEOS={
 "arch": [
  {
   "title": "Hindi | Microprocessor | 8086 | One Shot | @c4yourselfyt",
   "url": "https://www.youtube.com/watch?v=zwxdePXZiR0",
   "id": "zwxdePXZiR0",
   "channel": "C 4 Yourself",
   "dur": "1:21:03",
   "verified": "chapters and captions",
   "segments": [
    {
     "start": "14:00",
     "end": "22:40",
     "covers": "memory of 8086, 6 byte queue, pipelining"
    },
    {
     "start": "23:00",
     "end": "28:50",
     "covers": "BIU and EU, registers"
    },
    {
     "start": "38:24",
     "end": "43:34",
     "covers": "memory segmentation"
    },
    {
     "start": "43:34",
     "end": "53:24",
     "covers": "physical address with worked examples"
    }
   ],
   "tier": "main",
   "oneshot": true,
   "lang": "Hindi"
  },
  {
   "title": "8086 Architecture Part-1 Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=c8IQP8juPes",
   "id": "c8IQP8juPes",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "9:14",
   "segments": [
    {
     "start": "1:40",
     "end": "4:10",
     "covers": "the two units BIU and EU, segment registers, IP, physical address"
    },
    {
     "start": "4:10",
     "end": "8:45",
     "covers": "instruction queue: 6 bytes, first in first out, refilled when 2 bytes are empty"
    }
   ],
   "verified": "captions",
   "method": "8086 block diagram part 1: BIU and EU.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "8086 Architecture Part-2 Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=0xWt10RSTBI",
   "id": "0xWt10RSTBI",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "9:26",
   "segments": [
    {
     "start": "0:40",
     "end": "1:40",
     "covers": "instruction decoder and control unit"
    },
    {
     "start": "1:40",
     "end": "3:45",
     "covers": "SP, BP, SI, DI and the general purpose registers"
    },
    {
     "start": "3:45",
     "end": "6:40",
     "covers": "how the ALU executes an ADD, operand (temporary) register"
    },
    {
     "start": "6:40",
     "end": "7:30",
     "covers": "flag register: why it is there"
    }
   ],
   "verified": "captions",
   "method": "8086 block diagram part 2.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Memory Segmentation in 8086 Microprocessor Part-1 Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=p37tImh9tMg",
   "id": "p37tImh9tMg",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "9:10",
   "segments": [
    {
     "start": "1:15",
     "end": "2:55",
     "covers": "logical segmentation of 1 MB, 20 bit address"
    },
    {
     "start": "3:45",
     "end": "5:50",
     "covers": "code, data, stack and extra segments"
    },
    {
     "start": "6:15",
     "end": "8:20",
     "covers": "segment address and offset address"
    }
   ],
   "verified": "captions",
   "method": "Memory segmentation part 1: segments and physical address.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Memory Segmentation in 8086 Microprocessor Part-2 Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=UwZv1TeAzyI",
   "id": "UwZv1TeAzyI",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "10:47",
   "segments": [
    {
     "start": "1:15",
     "end": "3:20",
     "covers": "CS, DS, SS, ES hold the segment base"
    },
    {
     "start": "3:20",
     "end": "7:55",
     "covers": "IP, SP, BP, SI, DI give the offset"
    },
    {
     "start": "8:20",
     "end": "10:25",
     "covers": "largest and smallest size of a segment"
    }
   ],
   "verified": "captions",
   "method": "Memory segmentation part 2.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Pipelining in 8086 Microprocessor Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=D3cYktHYL1c",
   "id": "D3cYktHYL1c",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "8:31",
   "segments": [
    {
     "start": "0:25",
     "end": "4:10",
     "covers": "without pipelining: fetch, then execute"
    },
    {
     "start": "4:35",
     "end": "8:20",
     "covers": "pipelining: fetch the next instruction while one executes"
    }
   ],
   "verified": "captions",
   "method": "Pipelining and the instruction queue.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Architecture of 8086 Microprocessor: Detailed Block Diagram and Data Flow Model 8086",
   "url": "https://www.youtube.com/watch?v=Uuxa90Xl4Rs&t=367s",
   "id": "Uuxa90Xl4Rs",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "15:38",
   "segments": [
    {
     "start": "6:07",
     "end": "12:34",
     "covers": "segment registers and IP inside BIU"
    },
    {
     "start": "14:28",
     "end": "15:38",
     "covers": "general purpose registers and pointers inside EU"
    }
   ],
   "verified": "chapters",
   "method": "Explains registers by where they sit in the block diagram (BIU or EU).",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Memory Segmentation in 8086 Microprocessor: Basics and Overview",
   "url": "https://www.youtube.com/watch?v=Do30VvR2TqA&t=121s",
   "id": "Do30VvR2TqA",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "17:15",
   "segments": [
    {
     "start": "2:01",
     "end": "10:00",
     "covers": "segment basics and physical address calculation"
    },
    {
     "start": "10:00",
     "end": "13:54",
     "covers": "two worked physical address examples"
    },
    {
     "start": "15:32",
     "end": "17:15",
     "covers": "advantages of segmentation"
    }
   ],
   "verified": "chapters",
   "method": "Explains why memory is segmented, how the physical address is calculated, then two examples.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Pipelining in 8086 Microprocessor: Instruction Execution and Issues",
   "url": "https://www.youtube.com/watch?v=02SNMOHRIvA&t=353s",
   "id": "02SNMOHRIvA",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "12:01",
   "segments": [
    {
     "start": "5:53",
     "end": "10:01",
     "covers": "instruction execution in pipelining, issues, key points"
    }
   ],
   "verified": "chapters",
   "method": "Explains how pipelining speeds up 8086 instruction execution, then its issues.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "8086 Microprocessor One Shot | Abhiique | V2 Edduverse",
   "url": "https://www.youtube.com/watch?v=xHPWrOfMeFA",
   "id": "xHPWrOfMeFA",
   "channel": "V2 EdduVerse",
   "dur": "1:08:08",
   "verified": "chapters",
   "segments": [
    {
     "start": "9:31",
     "end": "22:23",
     "covers": "BIU and EU"
    },
    {
     "start": "22:23",
     "end": "33:10",
     "covers": "physical address, segmentation, segment and offset"
    },
    {
     "start": "39:19",
     "end": "44:54",
     "covers": "prefetch queue and pipelining"
    }
   ],
   "tier": "alt",
   "lang": "Hindi",
   "rank": 3
  }
 ],
 "regs": [
  {
   "title": "Accumulator in 8086 Microprocessor Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=NMIpx6E-K3Y",
   "id": "NMIpx6E-K3Y",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "3:58",
   "segments": [
    {
     "start": "1:40",
     "end": "3:40",
     "covers": "AL, AX and DX:AX as accumulator"
    }
   ],
   "verified": "captions",
   "method": "Accumulator (AX) only, not all registers.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Programming Model of 8086 Microprocessor: Registers and Overview | Microprocessor 8086",
   "url": "https://www.youtube.com/watch?v=kZnk6zvngCw&t=68s",
   "id": "kZnk6zvngCw",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "8:35",
   "segments": [
    {
     "start": "1:08",
     "end": "7:40",
     "covers": "general purpose, segment and offset pointer registers"
    }
   ],
   "verified": "chapters",
   "method": "Programming model: general purpose, segment, offset pointer registers and PSW.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Architecture of 8086 Microprocessor: Detailed Block Diagram and Data Flow Model 8086",
   "url": "https://www.youtube.com/watch?v=Uuxa90Xl4Rs&t=367s",
   "id": "Uuxa90Xl4Rs",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "15:38",
   "segments": [
    {
     "start": "6:07",
     "end": "12:34",
     "covers": "segment registers and IP inside BIU"
    },
    {
     "start": "14:28",
     "end": "15:38",
     "covers": "general purpose registers and pointers inside EU"
    }
   ],
   "verified": "chapters",
   "method": "Explains registers by where they sit in the block diagram (BIU or EU).",
   "tier": "extra",
   "rank": 2
  }
 ],
 "flags": [
  {
   "title": "Flag Register : Overflow Flag Explained with Examples in Hindi l 8086 Microprocessor",
   "url": "https://www.youtube.com/watch?v=c3naLdNPZls",
   "id": "c3naLdNPZls",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "7:24",
   "segments": [
    {
     "start": "1:00",
     "end": "2:00",
     "covers": "status flags and control flags"
    },
    {
     "start": "2:20",
     "end": "3:20",
     "covers": "signed 8 bit range: -128 to +127"
    },
    {
     "start": "3:20",
     "end": "7:20",
     "covers": "worked additions: when OF is set and when it is not"
    }
   ],
   "verified": "captions",
   "method": "Hindi. Overflow flag explained with worked addition examples.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Flag Register : Direction Flag and Interrupt Flag Explained in Hindi l 8086 Microprocessor",
   "url": "https://www.youtube.com/watch?v=iHFM7kMI1Ac",
   "id": "iHFM7kMI1Ac",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "6:56",
   "segments": [
    {
     "start": "0:20",
     "end": "3:40",
     "covers": "interrupt flag"
    },
    {
     "start": "3:40",
     "end": "6:20",
     "covers": "direction flag"
    }
   ],
   "verified": "captions",
   "method": "Direction flag and interrupt flag.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Flag Register : Trap Flag Explained in Hindi l 8086 Microprocessor",
   "url": "https://www.youtube.com/watch?v=HJJNKtIU0N0",
   "id": "HJJNKtIU0N0",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "4:12",
   "segments": [
    {
     "start": "1:00",
     "end": "3:55",
     "covers": "trap flag: single step mode"
    }
   ],
   "verified": "captions",
   "method": "Trap flag.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Flag Register in Microprocessor 8086 | Status Register of 8086 | Basics",
   "url": "https://www.youtube.com/watch?v=X50H1Hh4dBo&t=0s",
   "id": "X50H1Hh4dBo",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "8:19",
   "segments": [
    {
     "start": "0:00",
     "end": "5:15",
     "covers": "all 9 flags: CF PF AF ZF SF TF IF DF OF"
    },
    {
     "start": "5:15",
     "end": "8:19",
     "covers": "flag register layout and status vs control flags"
    }
   ],
   "verified": "chapters",
   "method": "Defines each flag one by one, then explains the flag register as a whole.",
   "tier": "extra",
   "rank": 2
  }
 ],
 "intr": [
  {
   "title": "Interrupts in 8086 Microprocessor Part-1 Explained in detail (Hindi)",
   "url": "https://www.youtube.com/watch?v=LDua-iaUPaY",
   "id": "LDua-iaUPaY",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "9:15",
   "segments": [
    {
     "start": "0:40",
     "end": "3:00",
     "covers": "what an interrupt is, main program and ISR, IRET"
    },
    {
     "start": "5:20",
     "end": "9:10",
     "covers": "why the return address is pushed: CS, then IP"
    }
   ],
   "verified": "captions",
   "method": "8086 interrupts part 1.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Interrupts in 8086 Microprocessor Part-2 Explained in detail (Hindi)",
   "url": "https://www.youtube.com/watch?v=sIRg_dp47OU",
   "id": "sIRg_dp47OU",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "10:08",
   "segments": [
    {
     "start": "0:20",
     "end": "3:10",
     "covers": "flags, CS and IP pushed, then popped by IRET"
    },
    {
     "start": "3:10",
     "end": "9:40",
     "covers": "interrupt vector table: 256 types, 4 bytes each, address = type x 4"
    }
   ],
   "verified": "captions",
   "method": "8086 interrupts part 2.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Interrupts in 8086 Microprocessor: Types and Functions Explained",
   "url": "https://www.youtube.com/watch?v=16EApk2NrtM&t=220s",
   "id": "16EApk2NrtM",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "8:53",
   "segments": [
    {
     "start": "3:40",
     "end": "8:53",
     "covers": "types of 8086 interrupts"
    }
   ],
   "verified": "chapters",
   "method": "Explains what an interrupt is, then the types of 8086 interrupts.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Interrupt Vector Table (IVT) in 8086 Microprocessor: Addressing and Details",
   "url": "https://www.youtube.com/watch?v=NtYq-ZeV78U&t=66s",
   "id": "NtYq-ZeV78U",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "9:44",
   "segments": [
    {
     "start": "1:06",
     "end": "4:37",
     "covers": "interrupt vector table basics and how each type is addressed"
    },
    {
     "start": "5:34",
     "end": "6:15",
     "covers": "type 0 divide error interrupt"
    },
    {
     "start": "6:15",
     "end": "9:44",
     "covers": "type 1 to type 4: single step, NMI, breakpoint, overflow"
    }
   ],
   "verified": "chapters",
   "method": "Explains the IVT layout and addressing, then the dedicated types 0 to 4 one by one.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Interrupt Service Routine (ISR) and Execution in 8086 Microprocessor: Detailed Steps | 8086",
   "url": "https://www.youtube.com/watch?v=A6GD83oDSu8&t=54s",
   "id": "A6GD83oDSu8",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "12:42",
   "segments": [
    {
     "start": "0:54",
     "end": "12:42",
     "covers": "interrupt service routine and execution steps (how 8086 responds)"
    }
   ],
   "verified": "chapters",
   "method": "Walks through the steps 8086 takes from receiving an interrupt to running the ISR.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Hardware Interrupts and Interrupt Priority in 8086 Microprocessor | Interrupt Controller",
   "url": "https://www.youtube.com/watch?v=qigLrccx3Rk&t=49s",
   "id": "qigLrccx3Rk",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "11:11",
   "segments": [
    {
     "start": "0:49",
     "end": "7:23",
     "covers": "hardware interrupts NMI and INTR"
    },
    {
     "start": "8:38",
     "end": "11:11",
     "covers": "interrupt priority in 8086"
    }
   ],
   "verified": "chapters",
   "method": "Hardware interrupts NMI and INTR, interrupt controller, then 8086 interrupt priority.",
   "tier": "extra",
   "rank": 2
  }
 ],
 "dma": [
  {
   "title": "DMA(Direct Memory Access) in 8085 Microprocessor Explained in Hindi l Microprocessor Series",
   "url": "https://www.youtube.com/watch?v=Tb4zIZYTdLk",
   "id": "Tb4zIZYTdLk",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "5:28",
   "segments": [
    {
     "start": "0:40",
     "end": "2:55",
     "covers": "why DMA is needed"
    },
    {
     "start": "3:00",
     "end": "5:00",
     "covers": "DMA controller, HOLD and HLDA"
    }
   ],
   "verified": "captions",
   "method": "DMA basics (shown on 8085, same idea).",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Direct Memory Access (DMA): Working, IO Transfer Modes, and Timing Explained",
   "url": "https://www.youtube.com/watch?v=gTloFC8-nh8&t=95s",
   "id": "gTloFC8-nh8",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "15:05",
   "segments": [
    {
     "start": "1:35",
     "end": "9:03",
     "covers": "what DMA is and how the DMA controller takes the bus"
    },
    {
     "start": "9:03",
     "end": "11:39",
     "covers": "DMA transfer modes"
    }
   ],
   "verified": "chapters",
   "method": "Explains how DMA works, then the DMA modes, then DMA timing.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "8257 Direct Memory Access: Basics of DMA, HOLD, HLDA, and Working Mechanism",
   "url": "https://www.youtube.com/watch?v=XbyEsuYlXHQ&t=151s",
   "id": "XbyEsuYlXHQ",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "9:18",
   "segments": [
    {
     "start": "2:31",
     "end": "9:18",
     "covers": "DMA basics, HOLD and HLDA handshake, working"
    }
   ],
   "verified": "chapters",
   "method": "DMA basics, the HOLD and HLDA signals, then how DMA works.",
   "tier": "extra",
   "rank": 2
  }
 ],
 "proc": [
  {
   "title": "PUSH and POP Instructions in 8086: Understanding Stack Memory",
   "url": "https://www.youtube.com/watch?v=OcaX_wr3gHE&t=18s",
   "id": "OcaX_wr3gHE",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "11:09",
   "segments": [
    {
     "start": "0:18",
     "end": "3:52",
     "covers": "stack memory, SP and SS"
    },
    {
     "start": "5:35",
     "end": "11:09",
     "covers": "worked PUSH and POP example"
    }
   ],
   "verified": "chapters",
   "method": "Explains stack memory, then a worked example of PUSH and POP on the stack.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "MACRO vs Procedure in Microprocessor 8086: Key Differences Explained",
   "url": "https://www.youtube.com/watch?v=6JlV3Eq9IDc&t=73s",
   "id": "6JlV3Eq9IDc",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "9:12",
   "segments": [
    {
     "start": "1:13",
     "end": "2:41",
     "covers": "procedure in 8086"
    },
    {
     "start": "5:05",
     "end": "9:12",
     "covers": "macro vs procedure comparison"
    }
   ],
   "verified": "chapters",
   "method": "Explains procedure, then macro, then compares the two.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Assembler Directives/Pseudo Codes in 8086 Microprocessor | 8086 Programming",
   "url": "https://www.youtube.com/watch?v=cMZ6xQX6rMs&t=407s",
   "id": "cMZ6xQX6rMs",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "22:21",
   "segments": [
    {
     "start": "6:47",
     "end": "8:20",
     "covers": "PROC and ENDP directives"
    },
    {
     "start": "20:50",
     "end": "21:18",
     "covers": "NEAR and FAR"
    }
   ],
   "verified": "chapters",
   "method": "Directive by directive explanation; these parts cover PROC/ENDP and NEAR/FAR.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "FACTORIAL PROGRAM BY RECURSION  IN 8086 PROGRAMMING",
   "url": "https://www.youtube.com/watch?v=e9DQoYnHASE",
   "id": "e9DQoYnHASE",
   "gp": false,
   "channel": "Digital Megatrends",
   "dur": "15:53",
   "segments": [
    {
     "start": "1:30",
     "end": "5:00",
     "covers": "the FACT procedure calls itself"
    },
    {
     "start": "5:00",
     "end": "13:00",
     "covers": "stack at each call and return, 5 factorial"
    }
   ],
   "verified": "captions",
   "method": "Factorial of a number using a recursive procedure in 8086 assembly.",
   "tier": "alt",
   "rank": 3
  }
 ],
 "encode": [
  {
   "title": "Introduction to 8086 Instruction format | Machine Code of an Instruction with example part-1|Bangla",
   "url": "https://www.youtube.com/watch?v=HHtenX9ux8s&t=170s",
   "id": "HHtenX9ux8s",
   "gp": false,
   "channel": "CSE Family",
   "dur": "12:47",
   "segments": [
    {
     "start": "2:50",
     "end": "5:02",
     "covers": "general 8086 instruction format, MOV opcode 100010"
    },
    {
     "start": "5:02",
     "end": "12:47",
     "covers": "REG field, then MOD and R/M table for MOV"
    }
   ],
   "verified": "chapters",
   "method": "Bangla. Explains the general format, the MOV opcode 100010, the REG field, then MOD and R/M for MOV.",
   "tier": "alt",
   "rank": 3
  },
  {
   "title": "Assembly to Machine Code Conversion in 8086 microprocessor|| how to convert assembly into machine",
   "url": "https://www.youtube.com/watch?v=K7pQlVQdb0U&t=94s",
   "id": "K7pQlVQdb0U",
   "gp": false,
   "channel": "Learn Online",
   "dur": "29:09",
   "segments": [
    {
     "start": "1:34",
     "end": "9:33",
     "covers": "instruction format breakdown"
    },
    {
     "start": "9:33",
     "end": "20:14",
     "covers": "register to register example and hex conversion"
    },
    {
     "start": "20:14",
     "end": "29:09",
     "covers": "memory mode with displacement, complex operands"
    }
   ],
   "verified": "chapters",
   "method": "Breaks down the instruction format fields, then converts register and memory examples to binary and hex.",
   "tier": "alt",
   "rank": 3,
   "noembed": true
  },
  {
   "title": "Hindi | Microprocessor | 8086 | One Shot | @c4yourselfyt",
   "url": "https://www.youtube.com/watch?v=zwxdePXZiR0",
   "id": "zwxdePXZiR0",
   "channel": "C 4 Yourself",
   "dur": "1:21:03",
   "verified": "captions",
   "segments": [
    {
     "start": "62:30",
     "end": "76:00",
     "covers": "D bit, W bit, MOD and R/M: machine code of MOV"
    }
   ],
   "tier": "alt",
   "lang": "Hindi",
   "rank": 3
  }
 ],
 "addr": [
  {
   "title": "Hindi | Microprocessor | 8086 | One Shot | @c4yourselfyt",
   "url": "https://www.youtube.com/watch?v=zwxdePXZiR0",
   "id": "zwxdePXZiR0",
   "channel": "C 4 Yourself",
   "dur": "1:21:03",
   "verified": "chapters and captions",
   "segments": [
    {
     "start": "53:24",
     "end": "60:35",
     "covers": "all addressing modes in one go"
    }
   ],
   "tier": "main",
   "oneshot": true,
   "lang": "Hindi"
  },
  {
   "title": "Immediate Addressing Mode in 8086 Microprocessor Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=SJa4mQUU7pI",
   "id": "SJa4mQUU7pI",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "4:38",
   "segments": [
    {
     "start": "1:15",
     "end": "4:35",
     "covers": "immediate addressing with examples"
    }
   ],
   "verified": "captions",
   "method": "Immediate addressing mode.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Register Addressing Mode in 8086 Microprocessor Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=kpk0IsEDNq4",
   "id": "kpk0IsEDNq4",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "4:10",
   "segments": [
    {
     "start": "0:25",
     "end": "4:00",
     "covers": "register addressing with examples"
    }
   ],
   "verified": "captions",
   "method": "Register addressing mode.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Direct Addressing Mode in 8086 Microprocessor Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=WsTG1HrMBwM",
   "id": "WsTG1HrMBwM",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "7:24",
   "segments": [
    {
     "start": "1:15",
     "end": "7:05",
     "covers": "direct addressing, 8 bit and 16 bit data from memory"
    }
   ],
   "verified": "captions",
   "method": "Direct addressing mode.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Indirect Addressing Mode in 8086 Microprocessor Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=hadH4RBMmfw",
   "id": "hadH4RBMmfw",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "11:44",
   "segments": [
    {
     "start": "1:15",
     "end": "4:35",
     "covers": "register indirect"
    },
    {
     "start": "4:35",
     "end": "7:20",
     "covers": "register relative (with displacement)"
    },
    {
     "start": "7:20",
     "end": "9:10",
     "covers": "base + index"
    },
    {
     "start": "9:10",
     "end": "11:15",
     "covers": "base + index + displacement"
    }
   ],
   "verified": "captions",
   "method": "Indirect addressing modes.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Implied Addressing Mode in 8086 Microprocessor Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=BpfK5pq--k0",
   "id": "BpfK5pq--k0",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "3:09",
   "segments": [
    {
     "start": "0:25",
     "end": "3:05",
     "covers": "implied addressing: STC, STD, CLD"
    }
   ],
   "verified": "captions",
   "method": "Implied addressing mode.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "I/O Addressing Mode : IN and OUT Explained in Hindi l 8086 Microprocessor",
   "url": "https://www.youtube.com/watch?v=Hd4b0yT8s6M",
   "id": "Hd4b0yT8s6M",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "7:35",
   "segments": [
    {
     "start": "1:00",
     "end": "2:30",
     "covers": "8 bit and 16 bit port address"
    },
    {
     "start": "2:30",
     "end": "5:30",
     "covers": "IN and OUT with a fixed port"
    },
    {
     "start": "5:30",
     "end": "7:30",
     "covers": "IN and OUT with the port address in DX"
    }
   ],
   "verified": "captions",
   "method": "I/O addressing mode: IN and OUT.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Addressing Modes in 8086 Microprocessor: Basics and Examples Explained",
   "url": "https://www.youtube.com/watch?v=GVjwui-OQhU&t=14s",
   "id": "GVjwui-OQhU",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "11:26",
   "segments": [
    {
     "start": "0:14",
     "end": "11:26",
     "covers": "immediate, register, direct, implied, indirect, register indirect, register relative, base index, base relative plus index"
    }
   ],
   "verified": "chapters",
   "method": "Goes through each 8086 addressing mode with examples.",
   "tier": "extra",
   "rank": 2
  }
 ],
 "iset": [
  {
   "title": "Data Transfer Instructions in 8086 Microprocessor Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=o47DAQza9TE",
   "id": "o47DAQza9TE",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "11:53",
   "segments": [
    {
     "start": "0:30",
     "end": "4:30",
     "covers": "MOV"
    },
    {
     "start": "4:30",
     "end": "7:00",
     "covers": "PUSH: SP goes down by 2"
    },
    {
     "start": "7:00",
     "end": "8:50",
     "covers": "POP: SP goes up by 2"
    },
    {
     "start": "8:50",
     "end": "10:30",
     "covers": "PUSHF and POPF"
    },
    {
     "start": "10:30",
     "end": "11:30",
     "covers": "XCHG, IN and OUT"
    }
   ],
   "verified": "captions",
   "method": "Data transfer instructions.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Arithmetic Instructions in 8086 Microprocessor Part-1 Explained with Examples in Hindi",
   "url": "https://www.youtube.com/watch?v=8LXxrFvMi6w",
   "id": "8LXxrFvMi6w",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "8:18",
   "segments": [
    {
     "start": "0:30",
     "end": "3:30",
     "covers": "ADD with 8 and 16 bit registers"
    },
    {
     "start": "3:30",
     "end": "6:20",
     "covers": "ADC: add with carry"
    },
    {
     "start": "6:20",
     "end": "8:00",
     "covers": "SUB and subtract with borrow"
    }
   ],
   "verified": "captions",
   "method": "Arithmetic instructions part 1.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Arithmetic Instructions in 8086 Microprocessor Part-2 Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=ZG7HnAW8rRY",
   "id": "ZG7HnAW8rRY",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "8:41",
   "segments": [
    {
     "start": "0:30",
     "end": "3:30",
     "covers": "MUL: 8 bit and 16 bit"
    },
    {
     "start": "3:30",
     "end": "4:50",
     "covers": "IMUL"
    },
    {
     "start": "4:50",
     "end": "8:00",
     "covers": "DIV: quotient and remainder"
    },
    {
     "start": "8:00",
     "end": "8:30",
     "covers": "IDIV"
    }
   ],
   "verified": "captions",
   "method": "Arithmetic instructions part 2.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Arithmetic Instructions in 8086 Microprocessor Part-3 Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=seOLyiBm82U",
   "id": "seOLyiBm82U",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "11:33",
   "segments": [
    {
     "start": "0:20",
     "end": "2:00",
     "covers": "NEG"
    },
    {
     "start": "2:00",
     "end": "5:00",
     "covers": "CMP and the flags"
    },
    {
     "start": "5:00",
     "end": "9:45",
     "covers": "CBW and CWD"
    },
    {
     "start": "10:00",
     "end": "11:30",
     "covers": "DAA and DAS"
    }
   ],
   "verified": "captions",
   "method": "Arithmetic instructions part 3.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Logical Instructions in 8086 Microprocessor Part-1 Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=VjnK1DqVtYA",
   "id": "VjnK1DqVtYA",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "6:55",
   "segments": [
    {
     "start": "1:00",
     "end": "2:00",
     "covers": "NOT"
    },
    {
     "start": "2:30",
     "end": "6:50",
     "covers": "AND and masking"
    }
   ],
   "verified": "captions",
   "method": "Logical instructions part 1.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Logical Instructions in 8086 Microprocessor Part-2 Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=BJWoxr4gTf8",
   "id": "BJWoxr4gTf8",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "5:50",
   "segments": [
    {
     "start": "0:00",
     "end": "1:45",
     "covers": "OR: set bits"
    },
    {
     "start": "2:00",
     "end": "4:20",
     "covers": "XOR: complement bits"
    },
    {
     "start": "4:20",
     "end": "5:45",
     "covers": "TEST"
    }
   ],
   "verified": "captions",
   "method": "Logical instructions part 2.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "XLAT Instruction Explained with example in Hindi l 8086 Microprocessor",
   "url": "https://www.youtube.com/watch?v=XFmwwnn6QT0",
   "id": "XFmwwnn6QT0",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "9:23",
   "segments": [
    {
     "start": "4:00",
     "end": "8:30",
     "covers": "lookup table and XLAT"
    }
   ],
   "verified": "captions",
   "method": "XLAT instruction.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Instruction set of 8086  | MPMC | Lec-28 | Bhanu Priya",
   "url": "https://www.youtube.com/watch?v=Ef3gbGIfG-c&t=98s",
   "id": "Ef3gbGIfG-c",
   "gp": false,
   "channel": "Education 4u",
   "dur": "12:09",
   "segments": [
    {
     "start": "1:38",
     "end": "12:09",
     "covers": "data transfer, arithmetic, bit manipulation, string, program transfer, processor control, iteration control, interrupt instructions"
    }
   ],
   "verified": "chapters",
   "method": "Goes through each instruction class of 8086 with its types.",
   "tier": "alt",
   "rank": 3
  }
 ],
 "pins": [
  {
   "title": "Memory Banking in 8086 Microprocessor Part-1 Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=la9oKJLUGME",
   "id": "la9oKJLUGME",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "10:21",
   "segments": [
    {
     "start": "4:00",
     "end": "10:00",
     "covers": "why memory is split in an even and an odd bank"
    }
   ],
   "verified": "captions",
   "method": "Memory banking part 1: BHE and A0 pins.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Memory Banking in 8086 Microprocessor Part-2 Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=Q3eZCOcMg7Q",
   "id": "Q3eZCOcMg7Q",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "11:00",
   "segments": [
    {
     "start": "0:00",
     "end": "4:00",
     "covers": "aligned and not aligned words"
    },
    {
     "start": "5:00",
     "end": "9:00",
     "covers": "BHE and A0 select the bank"
    }
   ],
   "verified": "captions",
   "method": "Memory banking part 2.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "PIN Diagram of 8086 Microprocessor: Configuration and Functions Explained | 8086",
   "url": "https://www.youtube.com/watch?v=D3S_J-KaJCU&t=25s",
   "id": "D3S_J-KaJCU",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "14:59",
   "segments": [
    {
     "start": "0:25",
     "end": "5:19",
     "covers": "pin diagram, AD0 to AD15, A16/S3 to A19/S6"
    },
    {
     "start": "5:19",
     "end": "6:37",
     "covers": "BHE"
    },
    {
     "start": "9:16",
     "end": "11:46",
     "covers": "MN/MX and READY"
    },
    {
     "start": "13:29",
     "end": "14:02",
     "covers": "TEST"
    }
   ],
   "verified": "chapters",
   "method": "Goes through the 8086 pins group by group.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Minimum Mode of 8086 Microprocessor: Basics and Overview",
   "url": "https://www.youtube.com/watch?v=a5aFYiNG7Go&t=15s",
   "id": "a5aFYiNG7Go",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "11:55",
   "segments": [
    {
     "start": "0:15",
     "end": "11:55",
     "covers": "minimum mode: control signals, address/data demultiplexing, clock, interrupts, DMA"
    }
   ],
   "verified": "chapters",
   "method": "Minimum mode system: control signals, address/data demultiplexing, clock, interrupts, DMA.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Maximum Mode in 8086 Microprocessor: MN/MX Signal and Coprocessor in Maximum Mode",
   "url": "https://www.youtube.com/watch?v=HDamllQXNOA&t=12s",
   "id": "HDamllQXNOA",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "11:26",
   "segments": [
    {
     "start": "0:12",
     "end": "11:26",
     "covers": "maximum mode: MN/MX, clock, coprocessor, status signals, demultiplexing, interrupts"
    }
   ],
   "verified": "chapters",
   "method": "Maximum mode system: MN/MX, coprocessor, status signals, demultiplexing.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "LOCK Signal in 8086 Microprocessor: Detailed Overview and Examples",
   "url": "https://www.youtube.com/watch?v=l5Ba6D52Qjo&t=13s",
   "id": "l5Ba6D52Qjo",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "9:15",
   "segments": [
    {
     "start": "0:13",
     "end": "9:15",
     "covers": "LOCK pin and LOCK prefix with example"
    }
   ],
   "verified": "chapters",
   "method": "Basics and details of the LOCK signal, then an example.",
   "tier": "extra",
   "rank": 2
  }
 ],
 "ieee": [
  {
   "title": "IEEE 754 Double Precision 64-bit Floating Point Format: Steps, Format, and Example",
   "url": "https://www.youtube.com/watch?v=WME1IkIHewU&t=45s",
   "id": "WME1IkIHewU",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "12:48",
   "segments": [
    {
     "start": "0:45",
     "end": "3:24",
     "covers": "double precision steps and 64 bit format"
    },
    {
     "start": "3:24",
     "end": "12:09",
     "covers": "worked example"
    }
   ],
   "verified": "chapters",
   "method": "Lists the conversion steps, shows the 64 bit format, then one full worked example.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "IEEE 754 Single Precision 32-bit Floating Point Format: Steps, Format, and Example",
   "url": "https://www.youtube.com/watch?v=XiE19xIWqwc&t=42s",
   "id": "XiE19xIWqwc",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "13:50",
   "segments": [
    {
     "start": "0:42",
     "end": "3:37",
     "covers": "single precision steps and 32 bit format"
    },
    {
     "start": "3:37",
     "end": "13:12",
     "covers": "worked example"
    }
   ],
   "verified": "chapters",
   "method": "Lists the conversion steps, shows the 32 bit format, then one full worked example.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "8087 Data types",
   "url": "https://www.youtube.com/watch?v=WjOljRp46Gw&t=114s",
   "id": "WjOljRp46Gw",
   "gp": false,
   "channel": "Electronics Tutorial",
   "dur": "20:17",
   "segments": [
    {
     "start": "1:54",
     "end": "11:23",
     "covers": "8087 data types: binary integer, packed BCD, real numbers"
    }
   ],
   "verified": "chapters",
   "method": "Lists the 8087 data types with their bit formats.",
   "tier": "alt",
   "rank": 3
  },
  {
   "title": "Architecture of 8087 Math Coprocessor - 8087 Math Coprocessor - Microprocessor",
   "url": "https://www.youtube.com/watch?v=1jNwskOqkDE&t=198s",
   "id": "1jNwskOqkDE",
   "gp": false,
   "channel": "Ekeeda",
   "dur": "46:51",
   "segments": [
    {
     "start": "3:18",
     "end": "8:14",
     "covers": "8087 control unit and extension unit"
    },
    {
     "start": "11:27",
     "end": "20:49",
     "covers": "status register"
    },
    {
     "start": "25:10",
     "end": "34:51",
     "covers": "control register: rounding, precision, masks"
    },
    {
     "start": "38:32",
     "end": "42:32",
     "covers": "numeric execution unit"
    }
   ],
   "verified": "chapters",
   "method": "8087 architecture: control unit, interface, status and control registers, numeric execution unit.",
   "tier": "alt",
   "rank": 3
  }
 ],
 "asm": [
  {
   "title": "FACTORIAL PROGRAM BY RECURSION  IN 8086 PROGRAMMING",
   "url": "https://www.youtube.com/watch?v=e9DQoYnHASE",
   "id": "e9DQoYnHASE",
   "gp": false,
   "channel": "Digital Megatrends",
   "dur": "15:53",
   "segments": [
    {
     "start": "1:30",
     "end": "5:00",
     "covers": "the FACT procedure calls itself"
    },
    {
     "start": "5:00",
     "end": "13:00",
     "covers": "stack at each call and return, 5 factorial"
    }
   ],
   "verified": "captions",
   "method": "8086 factorial program using recursion. Engineering Funda's 8086 program videos are members only.",
   "tier": "alt",
   "rank": 3
  }
 ],
 "ppi8255": [
  {
   "title": "Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2",
   "url": "https://www.youtube.com/watch?v=la-EoWUcSp4&t=55s",
   "id": "la-EoWUcSp4",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "11:17",
   "segments": [
    {
     "start": "0:55",
     "end": "4:56",
     "covers": "control word format"
    },
    {
     "start": "4:56",
     "end": "7:04",
     "covers": "BSR mode"
    },
    {
     "start": "7:54",
     "end": "11:17",
     "covers": "mode 0, mode 1, mode 2"
    }
   ],
   "verified": "chapters",
   "method": "Control word first, then BSR mode, then I/O modes 0, 1 and 2.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "8255 Programmable Peripheral Interface: Block Diagram and Working Explained",
   "url": "https://www.youtube.com/watch?v=JCAjbuvvXbA&t=239s",
   "id": "JCAjbuvvXbA",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "10:37",
   "segments": [
    {
     "start": "3:59",
     "end": "10:37",
     "covers": "block diagram, read/write logic, group A and B, ports"
    }
   ],
   "verified": "chapters",
   "method": "Block diagram of 8255 and what each control pin does.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "8255 Programming Guide: Control Word, Interfacing, and Addressing Details",
   "url": "https://www.youtube.com/watch?v=D9baeIvRXZo&t=135s",
   "id": "D9baeIvRXZo",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "12:42",
   "segments": [
    {
     "start": "2:15",
     "end": "4:53",
     "covers": "finding the control word"
    },
    {
     "start": "9:15",
     "end": "12:42",
     "covers": "program to access 8255"
    }
   ],
   "verified": "chapters",
   "method": "Control word, interfacing and addressing of 8255, then a program to access it.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "8255 Mode 1 Input Handshake",
   "url": "https://www.youtube.com/watch?v=VAemsD_yjrw",
   "id": "VAemsD_yjrw",
   "channel": "LEARN AND GROW",
   "dur": "8:53",
   "verified": "captions",
   "segments": [
    {
     "start": "1:20",
     "end": "4:00",
     "covers": "STB, IBF, INTE and INTR of port A in mode 1 input"
    },
    {
     "start": "4:40",
     "end": "6:40",
     "covers": "control word bits for mode 1"
    },
    {
     "start": "6:40",
     "end": "8:50",
     "covers": "timing of STB, IBF, INTR and RD"
    }
   ],
   "tier": "alt",
   "lang": "Hindi",
   "rank": 3
  }
 ],
 "pic8259": [
  {
   "title": "8259 Programmable Interrupt Controller: Block Diagram and Working Explained",
   "url": "https://www.youtube.com/watch?v=GPpYzCk38VI&t=199s",
   "id": "GPpYzCk38VI",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "17:25",
   "segments": [
    {
     "start": "3:19",
     "end": "11:24",
     "covers": "internal blocks: IRR, ISR, IMR, priority resolver, control logic, data bus buffer, read/write logic, cascade buffer"
    },
    {
     "start": "11:24",
     "end": "17:25",
     "covers": "working sequence"
    }
   ],
   "verified": "chapters",
   "method": "Block diagram of 8259 block by block, then how it works.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "14. Interfacing Chips (Part 5/7) IC-8259 Priority Modes, EoI, ICW1 and ICW2",
   "url": "https://www.youtube.com/watch?v=hYV_hjwJR_M",
   "id": "hYV_hjwJR_M",
   "gp": false,
   "channel": "Learning Begins",
   "dur": "44:44",
   "segments": [],
   "verified": "none",
   "method": "8259 priority modes (fully nested, rotation), EOI, ICW1 and ICW2.",
   "tier": "alt",
   "rank": 3
  },
  {
   "title": "Unit 3 L12.3 | Modes of 8259 |  Operating Modes of 8259 | Priority Modes of 8259",
   "url": "https://www.youtube.com/watch?v=3TPEf1HL_jw",
   "id": "3TPEf1HL_jw",
   "channel": "Techno Tutorials ( e-Learning)",
   "dur": "5:53",
   "verified": "captions",
   "segments": [
    {
     "start": "0:30",
     "end": "3:30",
     "covers": "three priority modes, fully nested mode"
    },
    {
     "start": "3:30",
     "end": "5:45",
     "covers": "automatic and specific rotation"
    }
   ],
   "tier": "alt",
   "lang": "English",
   "rank": 3,
   "noembed": true
  }
 ],
 "timer8254": [
  {
   "title": "Modes of 8254 Programmable Interval Timer: Control Word and Operational Basics",
   "url": "https://www.youtube.com/watch?v=vQb_w2xnw_Q&t=68s",
   "id": "vQb_w2xnw_Q",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "16:05",
   "segments": [
    {
     "start": "1:08",
     "end": "4:11",
     "covers": "control word"
    },
    {
     "start": "4:11",
     "end": "6:44",
     "covers": "mode 0 interrupt on terminal count with GATE and OUT"
    },
    {
     "start": "6:44",
     "end": "16:05",
     "covers": "modes 1 to 5"
    }
   ],
   "verified": "chapters",
   "method": "Control word first, then each of the 6 modes in turn.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "8253/54 Programmable Interval Timer: Block Diagram, Features, and Control Word Explained",
   "url": "https://www.youtube.com/watch?v=35iLTlQspKU&t=327s",
   "id": "35iLTlQspKU",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "12:37",
   "segments": [
    {
     "start": "5:27",
     "end": "12:37",
     "covers": "block diagram and control word"
    }
   ],
   "verified": "chapters",
   "method": "Block diagram of 8253/54 and the control word bit fields.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Read Back command for 8254 PIT",
   "url": "https://www.youtube.com/watch?v=Bna8wk8q_Qw",
   "id": "Bna8wk8q_Qw",
   "channel": "Hemant kumar vijayvergia",
   "dur": "10:21",
   "verified": "captions",
   "segments": [
    {
     "start": "0:40",
     "end": "2:00",
     "covers": "read back command format"
    },
    {
     "start": "2:00",
     "end": "7:20",
     "covers": "why the count must be latched"
    },
    {
     "start": "7:20",
     "end": "10:21",
     "covers": "latch count or status, status byte"
    }
   ],
   "tier": "alt",
   "lang": "English",
   "rank": 3
  }
 ],
 "i386": [
  {
   "title": "80386 Microprocessor Introduction Video in Hindi l Microprocessor Series",
   "url": "https://www.youtube.com/watch?v=bkcEOwxJb_c",
   "id": "bkcEOwxJb_c",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "7:19",
   "segments": [
    {
     "start": "0:50",
     "end": "2:55",
     "covers": "32 bit data bus, address space"
    },
    {
     "start": "2:55",
     "end": "5:25",
     "covers": "pipelining and clock"
    },
    {
     "start": "5:25",
     "end": "7:05",
     "covers": "virtual memory, paging, protection"
    }
   ],
   "verified": "captions",
   "method": "80386 introduction and features.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "80386 Microprocessor Flag Register Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=9H-yQakE16U",
   "id": "9H-yQakE16U",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "11:34",
   "segments": [
    {
     "start": "1:45",
     "end": "5:15",
     "covers": "IOPL"
    },
    {
     "start": "5:15",
     "end": "6:25",
     "covers": "nested task flag"
    },
    {
     "start": "6:25",
     "end": "10:00",
     "covers": "resume flag"
    }
   ],
   "verified": "captions",
   "method": "80386 flag register.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Block Diagram of Microprocessor 80386",
   "url": "https://www.youtube.com/watch?v=MkJtYdmOUKc&t=36s",
   "id": "MkJtYdmOUKc",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "11:40",
   "segments": [
    {
     "start": "0:36",
     "end": "11:40",
     "covers": "functional units: bus interface, prefetch, decode, execution, memory (segmentation and paging) unit"
    }
   ],
   "verified": "chapters",
   "method": "Block diagram of 80386 split into its functional units, explained one by one.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Real Mode, Protected Mode & Virtual Mode Microprocessor 80386, Modes of 80386",
   "url": "https://www.youtube.com/watch?v=VIVzqjuy62Q&t=148s",
   "id": "VIVzqjuy62Q",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "9:04",
   "segments": [
    {
     "start": "2:28",
     "end": "9:04",
     "covers": "real, protected and virtual 8086 modes"
    }
   ],
   "verified": "chapters",
   "method": "Explains each operating mode of 80386.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Features of Microprocessor 80386",
   "url": "https://www.youtube.com/watch?v=ehyyfsaL27c&t=67s",
   "id": "ehyyfsaL27c",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "11:19",
   "segments": [
    {
     "start": "1:07",
     "end": "11:19",
     "covers": "features: 32 bit buses, versions, pipelining, segmentation, paging"
    }
   ],
   "verified": "chapters",
   "method": "Lists 80386 features.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Comparision Of 80286,80386,80486 and Pentium Processors",
   "url": "https://www.youtube.com/watch?v=pQ22i8WiBiw&t=73s",
   "id": "pQ22i8WiBiw",
   "gp": false,
   "channel": "Vinay",
   "dur": "10:39",
   "segments": [
    {
     "start": "1:13",
     "end": "10:27",
     "covers": "table comparing 80286, 80386, 80486, Pentium: pins, buses, registers, clock, pipeline, modes, memory"
    }
   ],
   "verified": "subtitles",
   "method": "Comparison table by parameter. Careful: video says 80286 has real mode only and Pentium has a 64 bit address bus; check against slides.",
   "tier": "alt",
   "rank": 3
  }
 ],
 "hthread": [
  {
   "title": "CISC( Complex Instruction Set Computer) Vs RISC( Reduced Instruction Set Computer) Explained (Hindi)",
   "url": "https://www.youtube.com/watch?v=wqZYDg_C-sE",
   "id": "wqZYDg_C-sE",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "5:18",
   "segments": [],
   "verified": "none",
   "method": "CISC vs RISC.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "RISC vs CISC: Comparing Parameters and Features",
   "url": "https://www.youtube.com/watch?v=OdU-QpBbB1M&t=57s",
   "id": "OdU-QpBbB1M",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "9:42",
   "segments": [
    {
     "start": "0:57",
     "end": "9:42",
     "covers": "RISC vs CISC parameter by parameter"
    }
   ],
   "verified": "chapters",
   "method": "Comparison table of RISC and CISC.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Hyper Threading Explained",
   "url": "https://www.youtube.com/watch?v=lrT9Bl0MCXQ&t=0s",
   "id": "lrT9Bl0MCXQ",
   "gp": false,
   "channel": "PowerCert Animated Videos",
   "dur": "4:19",
   "segments": [
    {
     "start": "0:00",
     "end": "4:19",
     "covers": "what hyper threading is, how it works, uses"
    }
   ],
   "verified": "chapters",
   "method": "Animated explanation of what hyper threading is and how it works.",
   "tier": "alt",
   "rank": 3
  }
 ],
 "avr": [
  {
   "title": "Microprocessor Vs Microcontroller Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=-UANh2GlnrY",
   "id": "-UANh2GlnrY",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "6:42",
   "segments": [
    {
     "start": "1:15",
     "end": "6:40",
     "covers": "microprocessor vs microcontroller"
    }
   ],
   "verified": "captions",
   "method": "Microprocessor vs microcontroller.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Status Register of ATmega32 Microcontroller: Detailed Overview and Functions",
   "url": "https://www.youtube.com/watch?v=D78RexTIuKk&t=13s",
   "id": "D78RexTIuKk",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "11:03",
   "segments": [
    {
     "start": "0:13",
     "end": "8:15",
     "covers": "AVR status register bits C Z N V S H T I"
    },
    {
     "start": "8:15",
     "end": "11:03",
     "covers": "two worked examples"
    }
   ],
   "verified": "chapters",
   "method": "Explains each status register bit, then two worked examples.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Arithmetic Instructions and Programs in AVR Microcontrollers: Assembly Language Basics",
   "url": "https://www.youtube.com/watch?v=McIys6GMH2Q&t=13s",
   "id": "McIys6GMH2Q",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "8:16",
   "segments": [
    {
     "start": "0:13",
     "end": "3:11",
     "covers": "ADD, ADC, INC with a program"
    }
   ],
   "verified": "chapters",
   "method": "AVR arithmetic instructions with short programs.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Introduction to Microcontrollers vs. Microprocessors: Key Differences and Uses",
   "url": "https://www.youtube.com/watch?v=Fr2K9pzec8g&t=267s",
   "id": "Fr2K9pzec8g",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "11:42",
   "segments": [
    {
     "start": "4:27",
     "end": "8:01",
     "covers": "microprocessor vs microcontroller"
    }
   ],
   "verified": "chapters",
   "method": "Comparison table.",
   "tier": "extra",
   "rank": 2
  }
 ],
 "asm87": [
  {
   "title": "Instruction sets of 8087 Math Coprocessors",
   "url": "https://www.youtube.com/watch?v=yIDQIrh7QRU&t=7s",
   "id": "yIDQIrh7QRU",
   "gp": false,
   "channel": "Electronics Tutorial",
   "dur": "20:30",
   "segments": [
    {
     "start": "0:07",
     "end": "3:13",
     "covers": "8087 instruction set groups"
    },
    {
     "start": "9:47",
     "end": "18:42",
     "covers": "arithmetic, multiplication, constant instructions"
    },
    {
     "start": "18:42",
     "end": "20:30",
     "covers": "exercise and solution"
    }
   ],
   "verified": "chapters",
   "method": "8087 instruction groups and data types, arithmetic and constant instructions, then a solved exercise.",
   "tier": "alt",
   "rank": 3
  },
  {
   "title": "80387 Program to calculate Area of a Circle - Part-1",
   "url": "https://www.youtube.com/watch?v=hErD0cQIa-o",
   "id": "hErD0cQIa-o",
   "gp": false,
   "channel": "Rinku Badgujar",
   "dur": "3:39",
   "segments": [],
   "verified": "none",
   "method": "80387 program for area of a circle.",
   "tier": "alt",
   "rank": 3
  }
 ],
 "linker": [
  {
   "title": "Assembly Language Statement : Imperative, Declaration and Assembler Directives (HINDI)",
   "url": "https://www.youtube.com/watch?v=NpBYB88-oP0",
   "id": "NpBYB88-oP0",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "4:40",
   "segments": [],
   "verified": "none",
   "method": "Assembly statements and assembler directives.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Macro Definition ll Calling a Macro ll Expansion of Macro Explained with Examples in Hindi",
   "url": "https://www.youtube.com/watch?v=Z_aS4IU89e4",
   "id": "Z_aS4IU89e4",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "6:01",
   "segments": [],
   "verified": "none",
   "method": "Macro definition, calling and expansion.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Linear Search Algorithm Explained With Solved Example in Hindi l Design And Analysis Of Algorithm",
   "url": "https://www.youtube.com/watch?v=4RSUYXQm8Fc",
   "id": "4RSUYXQm8Fc",
   "channel": "5 Minutes Engineering",
   "gp": true,
   "dur": "9:11",
   "verified": "none",
   "segments": [],
   "tier": "main",
   "lang": "Hindi",
   "rank": 1
  },
  {
   "title": "Binary Search Algorithm Part-1 Explained With Solved Example in Hindi",
   "url": "https://www.youtube.com/watch?v=XcNSTJgG604",
   "id": "XcNSTJgG604",
   "channel": "5 Minutes Engineering",
   "gp": true,
   "dur": "9:01",
   "verified": "none",
   "segments": [],
   "tier": "main",
   "lang": "Hindi",
   "rank": 1
  },
  {
   "title": "Binary Search Algorithm Part-2 Explained With Solved Example in Hindi",
   "url": "https://www.youtube.com/watch?v=mr0Za8aOm94",
   "id": "mr0Za8aOm94",
   "channel": "5 Minutes Engineering",
   "gp": true,
   "dur": "4:12",
   "verified": "none",
   "segments": [],
   "tier": "main",
   "lang": "Hindi",
   "rank": 1
  },
  {
   "title": "Editor, Compiler, Assembler, Linker, and Loader: Understanding Their Roles and Functions",
   "url": "https://www.youtube.com/watch?v=g-wYLY-li9g&t=15s",
   "id": "g-wYLY-li9g",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "8:47",
   "segments": [
    {
     "start": "0:15",
     "end": "3:51",
     "covers": "translation flow: editor, compiler, assembler, linker, loader"
    },
    {
     "start": "6:26",
     "end": "8:47",
     "covers": "linker and loader"
    }
   ],
   "verified": "chapters",
   "method": "Overview of the tool chain, then editor, assembler, compiler, linker and loader one by one.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Assembler Directives/Pseudo Codes in 8086 Microprocessor | 8086 Programming",
   "url": "https://www.youtube.com/watch?v=cMZ6xQX6rMs&t=18s",
   "id": "cMZ6xQX6rMs",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "22:21",
   "segments": [
    {
     "start": "0:18",
     "end": "22:21",
     "covers": "assembler directives: SEGMENT, ASSUME, PROC, MACRO, DB DW, EQU, ORG, OFFSET, NEAR FAR"
    }
   ],
   "verified": "chapters",
   "method": "Each 8086 directive with an example line.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "MACRO vs Procedure in Microprocessor 8086: Key Differences Explained",
   "url": "https://www.youtube.com/watch?v=6JlV3Eq9IDc&t=161s",
   "id": "6JlV3Eq9IDc",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "9:12",
   "segments": [
    {
     "start": "2:41",
     "end": "5:05",
     "covers": "macro"
    }
   ],
   "verified": "chapters",
   "method": "Defines a macro with MACRO/ENDM.",
   "tier": "extra",
   "rank": 2
  }
 ],
 "vonneu": [
  {
   "title": "Processor Architectures : Von Neumann,Harvard,Super Harvard Architectures Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=LTVC8KpYBI8",
   "id": "LTVC8KpYBI8",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "5:34",
   "segments": [],
   "verified": "none",
   "method": "Von Neumann vs Harvard.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Von Neumann vs Harvard Architecture: Understanding the Key Differences",
   "url": "https://www.youtube.com/watch?v=YiZy6vfgtHU&t=56s",
   "id": "YiZy6vfgtHU",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "9:33",
   "segments": [
    {
     "start": "0:56",
     "end": "9:33",
     "covers": "Von Neumann vs Harvard table: memory, buses, execution, speed, cost"
    }
   ],
   "verified": "chapters",
   "method": "Explains both architectures, then compares them parameter by parameter.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Harvard and Von Neumann (Princeton) Architecture #Harvard #VonNeumann #AVRHarvardArchitecture",
   "url": "https://www.youtube.com/watch?v=kxpDNMZ2cng&t=44s",
   "id": "kxpDNMZ2cng",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "8:49",
   "segments": [
    {
     "start": "0:44",
     "end": "4:58",
     "covers": "Von Neumann and Harvard diagrams"
    }
   ],
   "verified": "chapters",
   "method": "Block diagrams of both architectures.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Von Neumann Architecture in Computer Organization and Architecture| Key Aspects of Memory and CPU",
   "url": "https://www.youtube.com/watch?v=3NycCmME87s",
   "id": "3NycCmME87s",
   "channel": "Engineering Funda",
   "dur": "9:25",
   "verified": "chapters",
   "segments": [
    {
     "start": "0:16",
     "end": "2:57",
     "covers": "program and data in the same memory"
    },
    {
     "start": "2:57",
     "end": "6:16",
     "covers": "Von Neumann figure, one bus, example"
    },
    {
     "start": "6:16",
     "end": "9:20",
     "covers": "registers, ALU, control unit, I/O"
    }
   ],
   "tier": "extra",
   "lang": "English",
   "rank": 2
  }
 ],
 "intro": [
  {
   "title": "Microprocessor Introduction Video in Hindi",
   "url": "https://www.youtube.com/watch?v=Gyel_XQTKN0",
   "id": "Gyel_XQTKN0",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "7:42",
   "segments": [
    {
     "start": "2:10",
     "end": "7:30",
     "covers": "what a microprocessor is and where it works"
    }
   ],
   "verified": "captions",
   "method": "What a microprocessor is.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "System Buses : Address, Data and Control Bus Explained in Hindi l Microprocessor Series",
   "url": "https://www.youtube.com/watch?v=CNcv-vdkv4I",
   "id": "CNcv-vdkv4I",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "8:46",
   "segments": [
    {
     "start": "0:50",
     "end": "3:20",
     "covers": "what a bus is and its width"
    },
    {
     "start": "3:20",
     "end": "8:20",
     "covers": "address, data and control bus in a write and a read"
    }
   ],
   "verified": "captions",
   "method": "Address, data and control bus.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "Microprocessor Vs Microcontroller Explained in Hindi",
   "url": "https://www.youtube.com/watch?v=-UANh2GlnrY",
   "id": "-UANh2GlnrY",
   "gp": true,
   "channel": "5 Minutes Engineering",
   "dur": "6:42",
   "segments": [
    {
     "start": "1:15",
     "end": "6:40",
     "covers": "microprocessor vs microcontroller"
    }
   ],
   "verified": "captions",
   "method": "Microprocessor vs microcontroller.",
   "tier": "main",
   "rank": 1
  },
  {
   "title": "History of Intel Microprocessors: Evolution and Development | Microprocessors",
   "url": "https://www.youtube.com/watch?v=Jm6wwsalLEM&t=13s",
   "id": "Jm6wwsalLEM",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "9:53",
   "segments": [
    {
     "start": "0:13",
     "end": "7:27",
     "covers": "Intel microprocessor history and generations"
    }
   ],
   "verified": "chapters",
   "method": "Timeline of Intel processors.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Comparison of Microprocessor and Microcontroller: Basics and Key Differences Explained",
   "url": "https://www.youtube.com/watch?v=QGg5jZEdT7A&t=11s",
   "id": "QGg5jZEdT7A",
   "gp": false,
   "channel": "Engineering Funda",
   "dur": "11:41",
   "segments": [
    {
     "start": "0:11",
     "end": "11:41",
     "covers": "microprocessor vs microcontroller"
    }
   ],
   "verified": "chapters",
   "method": "Structure of each, then comparison table.",
   "tier": "extra",
   "rank": 2
  },
  {
   "title": "Memory Mapped IO vs IO Mapped IO in 8086 Microprocessor: A Comparative Guide",
   "url": "https://www.youtube.com/watch?v=JIwutDnu3vM",
   "id": "JIwutDnu3vM",
   "channel": "Engineering Funda",
   "dur": "8:28",
   "verified": "chapters",
   "segments": [
    {
     "start": "0:20",
     "end": "1:25",
     "covers": "what memory mapped and I/O mapped I/O are"
    },
    {
     "start": "1:25",
     "end": "8:28",
     "covers": "comparison, point by point"
    }
   ],
   "tier": "extra",
   "lang": "English",
   "rank": 2
  }
 ]
};
// What the first two teachers do not teach. With id: watch that alternative. Without id: no video found.
window.VGAPS={
 "ppi8255": [
  {
   "concept": "Handshake signals of mode 1 input: STB, IBF, INTR, INTE",
   "id": "VAemsD_yjrw",
   "start": "1:20"
  },
  {
   "concept": "Methods of parallel data transfer: simple, strobe, single and double handshake"
  },
  {
   "concept": "Control word and BSR word that enable INTR"
  }
 ],
 "pic8259": [
  {
   "concept": "Priority modes: fully nested, automatic rotation, specific rotation",
   "id": "3TPEf1HL_jw",
   "start": "0:30",
   "note": "asked in 2025, 2024 and 2023"
  }
 ],
 "timer8254": [
  {
   "concept": "Read back command and status byte",
   "id": "Bna8wk8q_Qw",
   "start": "0:40"
  },
  {
   "concept": "Counter latch: why the count is latched",
   "id": "Bna8wk8q_Qw",
   "start": "2:00"
  }
 ],
 "encode": [
  {
   "concept": "Instruction format and the MOD R/M table",
   "id": "HHtenX9ux8s",
   "start": "2:50"
  },
  {
   "concept": "Worked codes with displacement",
   "id": "K7pQlVQdb0U",
   "start": "20:14"
  },
  {
   "concept": "IN with a port, and the segment override prefix CS:"
  }
 ],
 "ieee": [
  {
   "concept": "8087 data types",
   "id": "WjOljRp46Gw",
   "start": "1:54"
  },
  {
   "concept": "8087 status register",
   "id": "1jNwskOqkDE",
   "start": "11:27"
  },
  {
   "concept": "Rounding and precision control",
   "id": "1jNwskOqkDE",
   "start": "25:10"
  }
 ],
 "asm87": [
  {
   "concept": "8087 arithmetic and constant instructions",
   "id": "yIDQIrh7QRU",
   "start": "9:47"
  },
  {
   "concept": "Stack state after each line of a long expression"
  }
 ],
 "proc": [
  {
   "concept": "Recursive procedure: factorial with the stack",
   "id": "e9DQoYnHASE",
   "start": "1:30"
  },
  {
   "concept": "The four kinds of CALL, and the stack map with CALL and RET"
  }
 ],
 "asm": [
  {
   "concept": "Factorial program",
   "id": "e9DQoYnHASE",
   "start": "1:30"
  }
 ],
 "i386": [
  {
   "concept": "Table: 80286, 80386, 80486, Pentium",
   "id": "pQ22i8WiBiw",
   "start": "1:13"
  },
  {
   "concept": "80186"
  }
 ],
 "hthread": [
  {
   "concept": "Hyper-threading",
   "id": "lrT9Bl0MCXQ",
   "start": "0:00"
  },
  {
   "concept": "Features of Pentium"
  }
 ],
 "iset": [
  {
   "concept": "All classes of instructions in one video",
   "id": "Ef3gbGIfG-c",
   "start": "1:38"
  }
 ],
 "dma": [
  {
   "concept": "Transparent mode",
   "why": "The videos show only cycle stealing and burst mode."
  }
 ],
 "linker": [
  {
   "concept": "Absolute loader, disassembler, limits and steps of debugging"
  }
 ],
 "intro": [
  {
   "concept": "List of advantages of a microprocessor, kinds of peripherals, transputer"
  }
 ],
 "vonneu": [
  {
   "concept": "CPU execute cycle, step by step"
  }
 ],
 "avr": [
  {
   "concept": "COM instruction and the 8051 block diagram"
  }
 ]
};
// What the one-shot covers and misses.
window.VONE={
 "arch": {
  "covers": "Queue, pipelining, BIU and EU, segment registers and physical address. In Hindi.",
  "missing": [
   {
    "concept": "Advantages of segmentation",
    "id": "Do30VvR2TqA",
    "start": "15:32"
   }
  ]
 },
 "addr": {
  "covers": "Names and examples of all addressing modes.",
  "missing": [
   {
    "concept": "Offset with displacement, step by step (needed to find AH and AL)",
    "id": "hadH4RBMmfw",
    "start": "4:35"
   },
   {
    "concept": "IN and OUT ports",
    "id": "Hd4b0yT8s6M",
    "start": "1:00"
   }
  ]
 }
};
// Clips for one question.
window.QVIDS={
"2025-1a":[{"id":"Gyel_XQTKN0","title":"Microprocessor Introduction Video in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"2:10","end":"7:30","covers":"what a microprocessor is and where it works"}]}],
"2025-1b":[{"id":"16EApk2NrtM","title":"Interrupts in 8086 Microprocessor: Types and Functions Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"3:40","end":"8:53","covers":"types of interrupts in 8086"}]},{"id":"NtYq-ZeV78U","title":"Interrupt Vector Table (IVT) in 8086 Microprocessor: Addressing and Details","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:34","end":"6:15","covers":"type 0: divide error"},{"start":"6:52","end":"7:12","covers":"type 2: NMI"}]}],
"2025-1c":[{"id":"HHtenX9ux8s","title":"Introduction to 8086 Instruction format | Machine Code of an Instruction with example part-1|Bangla","ch":"CSE Family","teacher":"CSE Family","segments":[{"start":"2:50","end":"12:47","covers":"instruction format, REG, MOD and R/M for MOV"}]},{"id":"K7pQlVQdb0U","title":"Assembly to Machine Code Conversion in 8086 microprocessor|| how to convert assembly into machine","ch":"Learn Online","teacher":"Learn Online","noembed":true,"segments":[{"start":"9:33","end":"29:09","covers":"assembly to machine code, worked examples"}]},{"id":"Hd4b0yT8s6M","title":"I/O Addressing Mode : IN and OUT Explained in Hindi l 8086 Microprocessor","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:00","end":"7:30","covers":"IN and OUT"}]}],
"2025-2a":[{"id":"c3naLdNPZls","title":"Flag Register : Overflow Flag Explained with Examples in Hindi l 8086 Microprocessor","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"2:20","end":"7:20","covers":"signed range and two worked additions with OF"}]}],
"2025-2b":[{"id":"c8IQP8juPes","title":"8086 Architecture Part-1 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:40","end":"4:10","covers":"BIU and EU, segment registers, physical address"},{"start":"4:10","end":"8:45","covers":"6 byte instruction queue"}]},{"id":"0xWt10RSTBI","title":"8086 Architecture Part-2 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:40","end":"7:30","covers":"execution unit: decoder, registers, ALU, flags"}]},{"id":"c3naLdNPZls","title":"Flag Register : Overflow Flag Explained with Examples in Hindi l 8086 Microprocessor","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"2:20","end":"7:20","covers":"signed range and two worked additions with OF"}]}],
"2025-2c":[{"id":"Ef3gbGIfG-c","title":"Instruction set of 8086  | MPMC | Lec-28 | Bhanu Priya","ch":"Education 4u","teacher":"Education 4u","segments":[{"start":"1:38","end":"12:09","covers":"classes of instructions"}]}],
"2025-3a":[{"id":"Tb4zIZYTdLk","title":"DMA(Direct Memory Access) in 8085 Microprocessor Explained in Hindi l Microprocessor Series","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:40","end":"5:00","covers":"why DMA, HOLD and HLDA"}]},{"id":"gTloFC8-nh8","title":"Direct Memory Access (DMA): Working, IO Transfer Modes, and Timing Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:35","end":"9:03","covers":"how DMA works"},{"start":"9:03","end":"11:39","covers":"cycle stealing and burst mode (not transparent mode)"}]}],
"2025-3b":[{"id":"GPpYzCk38VI","title":"8259 Programmable Interrupt Controller: Block Diagram and Working Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"11:24","end":"17:25","covers":"working of 8259 step by step"}]}],
"2025-3c":[{"id":"kZnk6zvngCw","title":"Programming Model of 8086 Microprocessor: Registers and Overview | Microprocessor 8086","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:08","end":"3:38","covers":"general purpose registers"},{"start":"3:38","end":"7:40","covers":"segment registers and offset pointers"}]},{"id":"UwZv1TeAzyI","title":"Memory Segmentation in 8086 Microprocessor Part-2 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"3:20","end":"7:55","covers":"IP, SP, BP, SI, DI give the offset"}]}],
"2025-4a":[{"id":"D3S_J-KaJCU","title":"PIN Diagram of 8086 Microprocessor: Configuration and Functions Explained | 8086","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"9:16","end":"10:08","covers":"MN/MX pin"}]},{"id":"a5aFYiNG7Go","title":"Minimum Mode of 8086 Microprocessor: Basics and Overview","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:15","end":"11:55","covers":"minimum mode: control signals, clock, interrupts, DMA"}]}],
"2025-4b":[{"id":"o47DAQza9TE","title":"Data Transfer Instructions in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"4:30","end":"8:50","covers":"PUSH and POP with SP"}]},{"id":"OcaX_wr3gHE","title":"PUSH and POP Instructions in 8086: Understanding Stack Memory","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:35","end":"11:09","covers":"worked PUSH and POP example"}]},{"id":"6JlV3Eq9IDc","title":"MACRO vs Procedure in Microprocessor 8086: Key Differences Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:13","end":"2:41","covers":"procedure with CALL and RET"}]},{"id":"cMZ6xQX6rMs","title":"Assembler Directives/Pseudo Codes in 8086 Microprocessor | 8086 Programming","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"20:50","end":"21:18","covers":"NEAR and FAR"}]}],
"2025-4c":[{"id":"XiE19xIWqwc","title":"IEEE 754 Single Precision 32-bit Floating Point Format: Steps, Format, and Example","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:42","end":"13:12","covers":"single precision: steps, format, worked example"}]},{"id":"WME1IkIHewU","title":"IEEE 754 Double Precision 64-bit Floating Point Format: Steps, Format, and Example","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:45","end":"12:09","covers":"double precision: steps, format, worked example"}]}],
"2025-5a":[{"id":"CNcv-vdkv4I","title":"System Buses : Address, Data and Control Bus Explained in Hindi l Microprocessor Series","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:50","end":"8:20","covers":"CPU, memory and I/O joined by address, data and control bus"}]}],
"2025-5b":[{"id":"JCAjbuvvXbA","title":"8255 Programmable Peripheral Interface: Block Diagram and Working Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"3:59","end":"10:37","covers":"block diagram of 8255"}]},{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:55","end":"4:56","covers":"control word bits"}]}],
"2025-5c":[{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:55","end":"4:56","covers":"control word bits"},{"start":"4:56","end":"7:04","covers":"BSR mode"}]}],
"2025-6a":[{"id":"JIwutDnu3vM","title":"Memory Mapped IO vs IO Mapped IO in 8086 Microprocessor: A Comparative Guide","ch":"Engineering Funda","teacher":"Engineering Funda","lang":"English","segments":[{"start":"0:20","end":"8:28","covers":"memory mapped vs I/O mapped I/O"}]}],
"2025-6b":[{"id":"GPpYzCk38VI","title":"8259 Programmable Interrupt Controller: Block Diagram and Working Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"4:32","end":"7:58","covers":"IRR, ISR, IMR and priority resolver"}]}],
"2025-6c":[{"id":"vQb_w2xnw_Q","title":"Modes of 8254 Programmable Interval Timer: Control Word and Operational Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"4:11","end":"6:44","covers":"mode 0"},{"start":"10:59","end":"12:58","covers":"mode 3"}]}],
"2025-7a":[{"id":"3TPEf1HL_jw","title":"Unit 3 L12.3 | Modes of 8259 |  Operating Modes of 8259 | Priority Modes of 8259","ch":"Techno Tutorials ( e-Learning)","teacher":"Techno Tutorials ( e-Learning)","lang":"English","noembed":true,"segments":[{"start":"0:30","end":"5:45","covers":"fully nested, automatic and specific rotation"}]}],
"2025-7b":[{"id":"McIys6GMH2Q","title":"Arithmetic Instructions and Programs in AVR Microcontrollers: Assembly Language Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:13","end":"1:06","covers":"AVR ADD"},{"start":"1:53","end":"2:14","covers":"AVR INC"}]},{"id":"D78RexTIuKk","title":"Status Register of ATmega32 Microcontroller: Detailed Overview and Functions","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:13","end":"8:15","covers":"AVR status register bits"}]}],
"2025-7c":[{"id":"yIDQIrh7QRU","title":"Instruction sets of 8087 Math Coprocessors","ch":"Electronics Tutorial","teacher":"Electronics Tutorial","segments":[{"start":"9:47","end":"18:42","covers":"8087 arithmetic and constant instructions"}]}],
"2025-8a":[{"id":"kxpDNMZ2cng","title":"Harvard and Von Neumann (Princeton) Architecture #Harvard #VonNeumann #AVRHarvardArchitecture","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:44","end":"4:58","covers":"Von Neumann and Harvard figures"}]}],
"2025-8b":[{"id":"4RSUYXQm8Fc","title":"Linear Search Algorithm Explained With Solved Example in Hindi l Design And Analysis Of Algorithm","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:00","end":"9:11","covers":"whole video: linear search with an example"}]},{"id":"XcNSTJgG604","title":"Binary Search Algorithm Part-1 Explained With Solved Example in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:00","end":"9:01","covers":"whole video: binary search with an example"}]}],
"2025-8c":[{"id":"g-wYLY-li9g","title":"Editor, Compiler, Assembler, Linker, and Loader: Understanding Their Roles and Functions","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:15","end":"3:51","covers":"from source file to object file to executable file"},{"start":"6:26","end":"8:47","covers":"linker and loader"}]}],
"2024-1a":[{"id":"c3naLdNPZls","title":"Flag Register : Overflow Flag Explained with Examples in Hindi l 8086 Microprocessor","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"2:20","end":"7:20","covers":"signed range and two worked additions with OF"}]}],
"2024-1b":[{"id":"16EApk2NrtM","title":"Interrupts in 8086 Microprocessor: Types and Functions Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"3:40","end":"8:53","covers":"types of interrupts in 8086"}]},{"id":"sIRg_dp47OU","title":"Interrupts in 8086 Microprocessor Part-2 Explained in detail (Hindi)","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"3:10","end":"9:40","covers":"interrupt vector table, address = type x 4"}]}],
"2024-1c":[{"id":"kZnk6zvngCw","title":"Programming Model of 8086 Microprocessor: Registers and Overview | Microprocessor 8086","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:08","end":"3:38","covers":"general purpose registers"},{"start":"3:38","end":"7:40","covers":"segment registers and offset pointers"}]},{"id":"UwZv1TeAzyI","title":"Memory Segmentation in 8086 Microprocessor Part-2 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"3:20","end":"7:55","covers":"IP, SP, BP, SI, DI give the offset"}]}],
"2024-2a":[{"id":"Tb4zIZYTdLk","title":"DMA(Direct Memory Access) in 8085 Microprocessor Explained in Hindi l Microprocessor Series","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:40","end":"5:00","covers":"why DMA, HOLD and HLDA"}]},{"id":"gTloFC8-nh8","title":"Direct Memory Access (DMA): Working, IO Transfer Modes, and Timing Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:35","end":"9:03","covers":"how DMA works"},{"start":"9:03","end":"11:39","covers":"cycle stealing and burst mode (not transparent mode)"}]}],
"2024-2b":[{"id":"e9DQoYnHASE","title":"FACTORIAL PROGRAM BY RECURSION  IN 8086 PROGRAMMING","ch":"Digital Megatrends","teacher":"Digital Megatrends","segments":[{"start":"1:30","end":"13:00","covers":"recursive factorial with the stack at each call"}]}],
"2024-2c":[{"id":"HHtenX9ux8s","title":"Introduction to 8086 Instruction format | Machine Code of an Instruction with example part-1|Bangla","ch":"CSE Family","teacher":"CSE Family","segments":[{"start":"2:50","end":"12:47","covers":"instruction format, REG, MOD and R/M for MOV"}]},{"id":"K7pQlVQdb0U","title":"Assembly to Machine Code Conversion in 8086 microprocessor|| how to convert assembly into machine","ch":"Learn Online","teacher":"Learn Online","noembed":true,"segments":[{"start":"9:33","end":"29:09","covers":"assembly to machine code, worked examples"}]},{"id":"Hd4b0yT8s6M","title":"I/O Addressing Mode : IN and OUT Explained in Hindi l 8086 Microprocessor","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:00","end":"7:30","covers":"IN and OUT"}]}],
"2024-3a":[{"id":"WME1IkIHewU","title":"IEEE 754 Double Precision 64-bit Floating Point Format: Steps, Format, and Example","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:45","end":"12:09","covers":"double precision: steps, format, worked example"}]}],
"2024-3b":[{"id":"X50H1Hh4dBo","title":"Flag Register in Microprocessor 8086 | Status Register of 8086 | Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:58","end":"5:15","covers":"each flag of 8086"}]},{"id":"c3naLdNPZls","title":"Flag Register : Overflow Flag Explained with Examples in Hindi l 8086 Microprocessor","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"2:20","end":"7:20","covers":"signed range and two worked additions with OF"}]}],
"2024-3c":[{"id":"NtYq-ZeV78U","title":"Interrupt Vector Table (IVT) in 8086 Microprocessor: Addressing and Details","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:34","end":"6:15","covers":"type 0: divide error"}]},{"id":"A6GD83oDSu8","title":"Interrupt Service Routine (ISR) and Execution in 8086 Microprocessor: Detailed Steps | 8086","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:54","end":"12:42","covers":"how 8086 goes to the ISR and comes back"}]},{"id":"LDua-iaUPaY","title":"Interrupts in 8086 Microprocessor Part-1 Explained in detail (Hindi)","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"5:20","end":"9:10","covers":"CS and IP pushed before the ISR"}]}],
"2024-4a":[{"id":"gTloFC8-nh8","title":"Direct Memory Access (DMA): Working, IO Transfer Modes, and Timing Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"9:03","end":"11:39","covers":"cycle stealing and burst mode (not transparent mode)"}]}],
"2024-4b":[{"id":"D3S_J-KaJCU","title":"PIN Diagram of 8086 Microprocessor: Configuration and Functions Explained | 8086","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"9:16","end":"10:08","covers":"MN/MX pin"}]},{"id":"a5aFYiNG7Go","title":"Minimum Mode of 8086 Microprocessor: Basics and Overview","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:15","end":"11:55","covers":"minimum mode: control signals, clock, interrupts, DMA"}]}],
"2024-4c":[{"id":"o47DAQza9TE","title":"Data Transfer Instructions in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"4:30","end":"8:50","covers":"PUSH and POP with SP"},{"start":"8:50","end":"10:30","covers":"PUSHF and POPF"}]},{"id":"OcaX_wr3gHE","title":"PUSH and POP Instructions in 8086: Understanding Stack Memory","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:35","end":"11:09","covers":"worked PUSH and POP example"}]}],
"2024-4d":[{"id":"Ef3gbGIfG-c","title":"Instruction set of 8086  | MPMC | Lec-28 | Bhanu Priya","ch":"Education 4u","teacher":"Education 4u","segments":[{"start":"1:38","end":"12:09","covers":"classes of instructions"}]}],
"2024-5a":[{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"7:54","end":"11:17","covers":"mode 0, mode 1, mode 2"}]}],
"2024-5b":[{"id":"lrT9Bl0MCXQ","title":"Hyper Threading Explained","ch":"PowerCert Animated Videos","teacher":"PowerCert Animated Videos","segments":[{"start":"0:00","end":"4:19","covers":"what hyper-threading is and what it is good for"}]}],
"2024-6a":[{"id":"MkJtYdmOUKc","title":"Block Diagram of Microprocessor 80386","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:36","end":"11:40","covers":"units of 80386"}]}],
"2024-6b":[{"id":"GPpYzCk38VI","title":"8259 Programmable Interrupt Controller: Block Diagram and Working Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"4:32","end":"7:58","covers":"IRR, ISR, IMR and priority resolver"}]}],
"2024-6c":[{"id":"McIys6GMH2Q","title":"Arithmetic Instructions and Programs in AVR Microcontrollers: Assembly Language Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:13","end":"1:06","covers":"AVR ADD"}]},{"id":"D78RexTIuKk","title":"Status Register of ATmega32 Microcontroller: Detailed Overview and Functions","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:13","end":"8:15","covers":"AVR status register bits"},{"start":"8:15","end":"9:44","covers":"worked: C, H and Z after 38H + 2FH"}]}],
"2024-7a":[{"id":"3TPEf1HL_jw","title":"Unit 3 L12.3 | Modes of 8259 |  Operating Modes of 8259 | Priority Modes of 8259","ch":"Techno Tutorials ( e-Learning)","teacher":"Techno Tutorials ( e-Learning)","lang":"English","noembed":true,"segments":[{"start":"0:30","end":"5:45","covers":"fully nested, automatic and specific rotation"}]}],
"2024-7b":[{"id":"g-wYLY-li9g","title":"Editor, Compiler, Assembler, Linker, and Loader: Understanding Their Roles and Functions","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:15","end":"3:51","covers":"from source file to object file to executable file"},{"start":"6:26","end":"8:47","covers":"linker and loader"}]}],
"2024-7c":[{"id":"yIDQIrh7QRU","title":"Instruction sets of 8087 Math Coprocessors","ch":"Electronics Tutorial","teacher":"Electronics Tutorial","segments":[{"start":"9:47","end":"18:42","covers":"8087 arithmetic and constant instructions"}]}],
"2024-8a":[{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:55","end":"4:56","covers":"control word bits"}]},{"id":"D9baeIvRXZo","title":"8255 Programming Guide: Control Word, Interfacing, and Addressing Details","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"2:15","end":"4:53","covers":"finding a control word"}]}],
"2024-8b":[{"id":"kxpDNMZ2cng","title":"Harvard and Von Neumann (Princeton) Architecture #Harvard #VonNeumann #AVRHarvardArchitecture","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:44","end":"4:58","covers":"Von Neumann and Harvard figures"}]},{"id":"YiZy6vfgtHU","title":"Von Neumann vs Harvard Architecture: Understanding the Key Differences","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:56","end":"9:33","covers":"differences, point by point"}]}],
"2024-8c":[{"id":"vQb_w2xnw_Q","title":"Modes of 8254 Programmable Interval Timer: Control Word and Operational Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"6:44","end":"9:15","covers":"mode 1"}]}],
"2023-1a":[{"id":"c3naLdNPZls","title":"Flag Register : Overflow Flag Explained with Examples in Hindi l 8086 Microprocessor","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"2:20","end":"7:20","covers":"signed range and two worked additions with OF"}]}],
"2023-1b":[{"id":"c8IQP8juPes","title":"8086 Architecture Part-1 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:40","end":"4:10","covers":"BIU and EU, segment registers, physical address"},{"start":"4:10","end":"8:45","covers":"6 byte instruction queue"}]},{"id":"0xWt10RSTBI","title":"8086 Architecture Part-2 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:40","end":"7:30","covers":"execution unit: decoder, registers, ALU, flags"}]}],
"2023-1c":[{"id":"HHtenX9ux8s","title":"Introduction to 8086 Instruction format | Machine Code of an Instruction with example part-1|Bangla","ch":"CSE Family","teacher":"CSE Family","segments":[{"start":"2:50","end":"12:47","covers":"instruction format, REG, MOD and R/M for MOV"}]},{"id":"K7pQlVQdb0U","title":"Assembly to Machine Code Conversion in 8086 microprocessor|| how to convert assembly into machine","ch":"Learn Online","teacher":"Learn Online","noembed":true,"segments":[{"start":"9:33","end":"29:09","covers":"assembly to machine code, worked examples"}]},{"id":"Hd4b0yT8s6M","title":"I/O Addressing Mode : IN and OUT Explained in Hindi l 8086 Microprocessor","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:00","end":"7:30","covers":"IN and OUT"}]}],
"2023-2a":[{"id":"Tb4zIZYTdLk","title":"DMA(Direct Memory Access) in 8085 Microprocessor Explained in Hindi l Microprocessor Series","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:40","end":"5:00","covers":"why DMA, HOLD and HLDA"}]},{"id":"gTloFC8-nh8","title":"Direct Memory Access (DMA): Working, IO Transfer Modes, and Timing Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:35","end":"9:03","covers":"how DMA works"},{"start":"9:03","end":"11:39","covers":"cycle stealing and burst mode (not transparent mode)"}]}],
"2023-2b":[{"id":"o47DAQza9TE","title":"Data Transfer Instructions in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"4:30","end":"8:50","covers":"PUSH and POP with SP"},{"start":"8:50","end":"10:30","covers":"PUSHF and POPF"}]},{"id":"OcaX_wr3gHE","title":"PUSH and POP Instructions in 8086: Understanding Stack Memory","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:35","end":"11:09","covers":"worked PUSH and POP example"}]}],
"2023-2c":[{"id":"SJa4mQUU7pI","title":"Immediate Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"4:35","covers":"immediate addressing"}]},{"id":"kpk0IsEDNq4","title":"Register Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:25","end":"4:00","covers":"register addressing"}]},{"id":"WsTG1HrMBwM","title":"Direct Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"7:05","covers":"direct addressing"}]},{"id":"hadH4RBMmfw","title":"Indirect Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"11:15","covers":"indirect modes and how the offset is made"}]}],
"2023-3a":[{"id":"X50H1Hh4dBo","title":"Flag Register in Microprocessor 8086 | Status Register of 8086 | Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:58","end":"5:15","covers":"each flag of 8086"}]},{"id":"c3naLdNPZls","title":"Flag Register : Overflow Flag Explained with Examples in Hindi l 8086 Microprocessor","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"2:20","end":"7:20","covers":"signed range and two worked additions with OF"}]}],
"2023-3b":[{"id":"NtYq-ZeV78U","title":"Interrupt Vector Table (IVT) in 8086 Microprocessor: Addressing and Details","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:34","end":"6:15","covers":"type 0: divide error"}]},{"id":"A6GD83oDSu8","title":"Interrupt Service Routine (ISR) and Execution in 8086 Microprocessor: Detailed Steps | 8086","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:54","end":"12:42","covers":"how 8086 goes to the ISR and comes back"}]},{"id":"LDua-iaUPaY","title":"Interrupts in 8086 Microprocessor Part-1 Explained in detail (Hindi)","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"5:20","end":"9:10","covers":"CS and IP pushed before the ISR"}]}],
"2023-3c":[{"id":"Ef3gbGIfG-c","title":"Instruction set of 8086  | MPMC | Lec-28 | Bhanu Priya","ch":"Education 4u","teacher":"Education 4u","segments":[{"start":"1:38","end":"12:09","covers":"classes of instructions"}]}],
"2023-4a":[{"id":"XiE19xIWqwc","title":"IEEE 754 Single Precision 32-bit Floating Point Format: Steps, Format, and Example","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:42","end":"13:12","covers":"single precision: steps, format, worked example"}]}],
"2023-4b":[{"id":"GPpYzCk38VI","title":"8259 Programmable Interrupt Controller: Block Diagram and Working Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"11:24","end":"17:25","covers":"working of 8259 step by step"}]}],
"2023-4c":[{"id":"WjOljRp46Gw","title":"8087 Data types","ch":"Electronics Tutorial","teacher":"Electronics Tutorial","segments":[{"start":"1:54","end":"11:23","covers":"8087 data types"}]}],
"2023-5b":[{"id":"lrT9Bl0MCXQ","title":"Hyper Threading Explained","ch":"PowerCert Animated Videos","teacher":"PowerCert Animated Videos","segments":[{"start":"0:00","end":"4:19","covers":"what hyper-threading is and what it is good for"}]},{"id":"g-wYLY-li9g","title":"Editor, Compiler, Assembler, Linker, and Loader: Understanding Their Roles and Functions","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"6:26","end":"8:47","covers":"linker and loader"}]}],
"2023-5c":[{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"8:32","end":"9:42","covers":"mode 1 with handshake"}]},{"id":"VAemsD_yjrw","title":"8255 Mode 1 Input Handshake","ch":"LEARN AND GROW","teacher":"LEARN AND GROW","lang":"Hindi","segments":[{"start":"1:20","end":"4:00","covers":"STB, IBF, INTE, INTR of port A"},{"start":"6:40","end":"8:50","covers":"timing of mode 1 input"}]}],
"2023-6a":[{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:55","end":"4:56","covers":"control word bits"},{"start":"4:56","end":"7:04","covers":"BSR mode in general: D3 D2 D1 pick one pin of port C, D0 sets or resets it (use this to set PC4 in step 2)"}]},{"id":"VAemsD_yjrw","title":"8255 Mode 1 Input Handshake","ch":"LEARN AND GROW","teacher":"LEARN AND GROW","lang":"Hindi","segments":[{"start":"1:20","end":"4:00","covers":"STB, IBF, INTE, INTR of port A"},{"start":"6:40","end":"8:50","covers":"timing of mode 1 input"}]}],
"2023-6b":[{"id":"GPpYzCk38VI","title":"8259 Programmable Interrupt Controller: Block Diagram and Working Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"4:32","end":"7:58","covers":"IRR, ISR, IMR and priority resolver"}]}],
"2023-6c":[{"id":"Bna8wk8q_Qw","title":"Read Back command for 8254 PIT","ch":"Hemant kumar vijayvergia","teacher":"Hemant kumar vijayvergia","lang":"English","segments":[{"start":"0:40","end":"10:21","covers":"read back command, latching, status byte"}]}],
"2023-7a":[{"id":"pQ22i8WiBiw","title":"Comparision Of 80286,80386,80486 and Pentium Processors","ch":"Vinay","teacher":"Vinay","segments":[{"start":"1:13","end":"10:27","covers":"80286, 80386, 80486 and Pentium in one table (80186 is not in it)"}]},{"id":"GPpYzCk38VI","title":"8259 Programmable Interrupt Controller: Block Diagram and Working Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:28","end":"3:19","covers":"features of 8259"}]}],
"2023-7b":[{"id":"g-wYLY-li9g","title":"Editor, Compiler, Assembler, Linker, and Loader: Understanding Their Roles and Functions","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:15","end":"3:51","covers":"from source file to object file to executable file"},{"start":"6:26","end":"8:47","covers":"linker and loader"}]}],
"2023-7c":[{"id":"D78RexTIuKk","title":"Status Register of ATmega32 Microcontroller: Detailed Overview and Functions","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:13","end":"8:15","covers":"AVR status register bits"},{"start":"8:15","end":"9:44","covers":"worked: C, H and Z after 38H + 2FH"}]}],
"2023-8a":[{"id":"XcNSTJgG604","title":"Binary Search Algorithm Part-1 Explained With Solved Example in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:00","end":"9:01","covers":"whole video: binary search with an example"}]}],
"2023-8b":[{"id":"3NycCmME87s","title":"Von Neumann Architecture in Computer Organization and Architecture| Key Aspects of Memory and CPU","ch":"Engineering Funda","teacher":"Engineering Funda","lang":"English","segments":[{"start":"0:16","end":"9:20","covers":"Von Neumann computer: memory, bus, CPU parts"}]}],
"2023-8c":[{"id":"e9DQoYnHASE","title":"FACTORIAL PROGRAM BY RECURSION  IN 8086 PROGRAMMING","ch":"Digital Megatrends","teacher":"Digital Megatrends","segments":[{"start":"1:30","end":"13:00","covers":"recursive factorial with the stack at each call"}]}],
"2023o-1a":[{"id":"Gyel_XQTKN0","title":"Microprocessor Introduction Video in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"2:10","end":"7:30","covers":"what a microprocessor is and where it works"}]}],
"2023o-1b":[{"id":"o47DAQza9TE","title":"Data Transfer Instructions in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"4:30","end":"8:50","covers":"PUSH and POP with SP"},{"start":"8:50","end":"10:30","covers":"PUSHF and POPF"}]},{"id":"OcaX_wr3gHE","title":"PUSH and POP Instructions in 8086: Understanding Stack Memory","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:35","end":"11:09","covers":"worked PUSH and POP example"}]}],
"2023o-1c":[{"id":"X50H1Hh4dBo","title":"Flag Register in Microprocessor 8086 | Status Register of 8086 | Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:58","end":"5:15","covers":"each flag of 8086"}]},{"id":"c3naLdNPZls","title":"Flag Register : Overflow Flag Explained with Examples in Hindi l 8086 Microprocessor","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"2:20","end":"7:20","covers":"signed range and two worked additions with OF"}]}],
"2023o-2a":[{"id":"gTloFC8-nh8","title":"Direct Memory Access (DMA): Working, IO Transfer Modes, and Timing Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"9:03","end":"11:39","covers":"cycle stealing and burst mode (not transparent mode)"}]}],
"2023o-2b":[{"id":"16EApk2NrtM","title":"Interrupts in 8086 Microprocessor: Types and Functions Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"3:40","end":"8:53","covers":"types of interrupts in 8086"}]},{"id":"NtYq-ZeV78U","title":"Interrupt Vector Table (IVT) in 8086 Microprocessor: Addressing and Details","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"6:15","end":"6:52","covers":"type 1: single step"},{"start":"7:12","end":"7:57","covers":"type 3: breakpoint"}]}],
"2023o-2c":[{"id":"sIRg_dp47OU","title":"Interrupts in 8086 Microprocessor Part-2 Explained in detail (Hindi)","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"6:40","end":"9:40","covers":"address = type x 4, IP first and then CS"}]}],
"2023o-2d":[{"id":"UwZv1TeAzyI","title":"Memory Segmentation in 8086 Microprocessor Part-2 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"3:20","covers":"segment registers"}]},{"id":"Do30VvR2TqA","title":"Memory Segmentation in 8086 Microprocessor: Basics and Overview","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"8:20","end":"13:54","covers":"physical address: rule and two worked examples"}]}],
"2023o-3a":[{"id":"XiE19xIWqwc","title":"IEEE 754 Single Precision 32-bit Floating Point Format: Steps, Format, and Example","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:42","end":"13:12","covers":"single precision: steps, format, worked example"}]},{"id":"WME1IkIHewU","title":"IEEE 754 Double Precision 64-bit Floating Point Format: Steps, Format, and Example","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:45","end":"12:09","covers":"double precision: steps, format, worked example"}]}],
"2023o-3b":[{"id":"1jNwskOqkDE","title":"Architecture of 8087 Math Coprocessor - 8087 Math Coprocessor - Microprocessor","ch":"Ekeeda","teacher":"Ekeeda","segments":[{"start":"25:10","end":"34:51","covers":"8087 control register"}]}],
"2023o-3c":[{"id":"e9DQoYnHASE","title":"FACTORIAL PROGRAM BY RECURSION  IN 8086 PROGRAMMING","ch":"Digital Megatrends","teacher":"Digital Megatrends","segments":[{"start":"1:30","end":"13:00","covers":"recursive factorial with the stack at each call"}]}],
"2023o-3d":[{"id":"HHtenX9ux8s","title":"Introduction to 8086 Instruction format | Machine Code of an Instruction with example part-1|Bangla","ch":"CSE Family","teacher":"CSE Family","segments":[{"start":"2:50","end":"12:47","covers":"instruction format, REG, MOD and R/M for MOV"}]},{"id":"K7pQlVQdb0U","title":"Assembly to Machine Code Conversion in 8086 microprocessor|| how to convert assembly into machine","ch":"Learn Online","teacher":"Learn Online","noembed":true,"segments":[{"start":"9:33","end":"29:09","covers":"assembly to machine code, worked examples"}]}],
"2023o-4a":[{"id":"kZnk6zvngCw","title":"Programming Model of 8086 Microprocessor: Registers and Overview | Microprocessor 8086","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:08","end":"3:38","covers":"general purpose registers"}]},{"id":"UwZv1TeAzyI","title":"Memory Segmentation in 8086 Microprocessor Part-2 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"3:20","end":"7:55","covers":"IP, SP, BP, SI, DI give the offset"}]}],
"2023o-4c":[{"id":"SJa4mQUU7pI","title":"Immediate Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"4:35","covers":"immediate addressing"}]},{"id":"kpk0IsEDNq4","title":"Register Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:25","end":"4:00","covers":"register addressing"}]},{"id":"WsTG1HrMBwM","title":"Direct Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"7:05","covers":"direct addressing"}]},{"id":"hadH4RBMmfw","title":"Indirect Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"11:15","covers":"indirect modes and how the offset is made"}]}],
"2023o-5a":[{"id":"JCAjbuvvXbA","title":"8255 Programmable Peripheral Interface: Block Diagram and Working Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:16","end":"3:59","covers":"features of 8255"},{"start":"3:59","end":"10:37","covers":"block diagram of 8255"}]}],
"2023o-5c":[{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"7:54","end":"11:17","covers":"mode 0, mode 1, mode 2"}]}],
"2023o-6a":[{"id":"Bna8wk8q_Qw","title":"Read Back command for 8254 PIT","ch":"Hemant kumar vijayvergia","teacher":"Hemant kumar vijayvergia","lang":"English","segments":[{"start":"0:40","end":"10:21","covers":"read back command, latching, status byte"}]}],
"2023o-6b":[{"id":"g-wYLY-li9g","title":"Editor, Compiler, Assembler, Linker, and Loader: Understanding Their Roles and Functions","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:15","end":"3:51","covers":"from source file to object file to executable file"},{"start":"6:26","end":"8:47","covers":"linker and loader"}]}],
"2023o-6c":[{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:55","end":"4:56","covers":"control word bits"},{"start":"4:56","end":"7:04","covers":"BSR mode"}]}],
"2023o-7a":[{"id":"3TPEf1HL_jw","title":"Unit 3 L12.3 | Modes of 8259 |  Operating Modes of 8259 | Priority Modes of 8259","ch":"Techno Tutorials ( e-Learning)","teacher":"Techno Tutorials ( e-Learning)","lang":"English","noembed":true,"segments":[{"start":"0:30","end":"5:45","covers":"fully nested, automatic and specific rotation"}]}],
"2023o-7b":[{"id":"OdU-QpBbB1M","title":"RISC vs CISC: Comparing Parameters and Features","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:57","end":"9:42","covers":"RISC vs CISC, point by point"}]},{"id":"Bna8wk8q_Qw","title":"Read Back command for 8254 PIT","ch":"Hemant kumar vijayvergia","teacher":"Hemant kumar vijayvergia","lang":"English","segments":[{"start":"0:40","end":"10:21","covers":"read back command, latching, status byte"}]}],
"2023o-7c":[{"id":"vQb_w2xnw_Q","title":"Modes of 8254 Programmable Interval Timer: Control Word and Operational Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"6:44","end":"9:15","covers":"mode 1"},{"start":"10:59","end":"12:58","covers":"mode 3"}]}],
"2023o-8a":[{"id":"pQ22i8WiBiw","title":"Comparision Of 80286,80386,80486 and Pentium Processors","ch":"Vinay","teacher":"Vinay","segments":[{"start":"1:13","end":"10:27","covers":"80286, 80386, 80486 and Pentium in one table (80186 is not in it)"}]},{"id":"GPpYzCk38VI","title":"8259 Programmable Interrupt Controller: Block Diagram and Working Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:28","end":"3:19","covers":"features of 8259"}]}],
"2023o-8b":[{"id":"3NycCmME87s","title":"Von Neumann Architecture in Computer Organization and Architecture| Key Aspects of Memory and CPU","ch":"Engineering Funda","teacher":"Engineering Funda","lang":"English","segments":[{"start":"0:16","end":"9:20","covers":"Von Neumann computer: memory, bus, CPU parts"}]}],
"2023o-8c":[{"id":"yIDQIrh7QRU","title":"Instruction sets of 8087 Math Coprocessors","ch":"Electronics Tutorial","teacher":"Electronics Tutorial","segments":[{"start":"9:47","end":"18:42","covers":"8087 arithmetic and constant instructions"}]}],
"2022-1c":[{"id":"UwZv1TeAzyI","title":"Memory Segmentation in 8086 Microprocessor Part-2 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"3:20","covers":"segment registers"}]},{"id":"Do30VvR2TqA","title":"Memory Segmentation in 8086 Microprocessor: Basics and Overview","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"8:20","end":"13:54","covers":"physical address: rule and two worked examples"}]}],
"2022-1d":[{"id":"UwZv1TeAzyI","title":"Memory Segmentation in 8086 Microprocessor Part-2 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"3:20","end":"7:55","covers":"IP, SP, BP, SI, DI give the offset"}]},{"id":"Do30VvR2TqA","title":"Memory Segmentation in 8086 Microprocessor: Basics and Overview","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"8:20","end":"13:54","covers":"physical address: rule and two worked examples"}]}],
"2022-3a":[{"id":"XiE19xIWqwc","title":"IEEE 754 Single Precision 32-bit Floating Point Format: Steps, Format, and Example","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:42","end":"13:12","covers":"single precision: steps, format, worked example"}]},{"id":"WME1IkIHewU","title":"IEEE 754 Double Precision 64-bit Floating Point Format: Steps, Format, and Example","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:45","end":"12:09","covers":"double precision: steps, format, worked example"}]}],
"2022-3c":[{"id":"SJa4mQUU7pI","title":"Immediate Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"4:35","covers":"immediate addressing"}]},{"id":"kpk0IsEDNq4","title":"Register Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:25","end":"4:00","covers":"register addressing"}]},{"id":"WsTG1HrMBwM","title":"Direct Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"7:05","covers":"direct addressing"}]},{"id":"hadH4RBMmfw","title":"Indirect Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"11:15","covers":"indirect modes and how the offset is made"}]}],
"2022-4a":[{"id":"HHtenX9ux8s","title":"Introduction to 8086 Instruction format | Machine Code of an Instruction with example part-1|Bangla","ch":"CSE Family","teacher":"CSE Family","segments":[{"start":"2:50","end":"12:47","covers":"instruction format, REG, MOD and R/M for MOV"}]},{"id":"K7pQlVQdb0U","title":"Assembly to Machine Code Conversion in 8086 microprocessor|| how to convert assembly into machine","ch":"Learn Online","teacher":"Learn Online","noembed":true,"segments":[{"start":"9:33","end":"29:09","covers":"assembly to machine code, worked examples"}]}],
"2022-4c":[{"id":"X50H1Hh4dBo","title":"Flag Register in Microprocessor 8086 | Status Register of 8086 | Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:58","end":"5:15","covers":"each flag of 8086"}]},{"id":"c3naLdNPZls","title":"Flag Register : Overflow Flag Explained with Examples in Hindi l 8086 Microprocessor","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"2:20","end":"7:20","covers":"signed range and two worked additions with OF"}]}],
"2022-5c":[{"id":"35iLTlQspKU","title":"8253/54 Programmable Interval Timer: Block Diagram, Features, and Control Word Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:49","end":"5:27","covers":"features of 8254"}]}],
"2022-6a":[{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:55","end":"4:56","covers":"control word bits"}]},{"id":"D9baeIvRXZo","title":"8255 Programming Guide: Control Word, Interfacing, and Addressing Details","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"2:15","end":"4:53","covers":"finding a control word"}]}],
"2022-7a":[{"id":"vQb_w2xnw_Q","title":"Modes of 8254 Programmable Interval Timer: Control Word and Operational Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"10:59","end":"12:58","covers":"mode 3"},{"start":"12:58","end":"13:49","covers":"mode 4"}]}],
"2022-7b":[{"id":"OdU-QpBbB1M","title":"RISC vs CISC: Comparing Parameters and Features","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:57","end":"9:42","covers":"RISC vs CISC, point by point"}]}],
"2022-7c":[{"id":"yIDQIrh7QRU","title":"Instruction sets of 8087 Math Coprocessors","ch":"Electronics Tutorial","teacher":"Electronics Tutorial","segments":[{"start":"9:47","end":"18:42","covers":"8087 arithmetic and constant instructions"}]}],
"2021-1b":[{"id":"o47DAQza9TE","title":"Data Transfer Instructions in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"4:30","end":"8:50","covers":"PUSH and POP with SP"},{"start":"8:50","end":"10:30","covers":"PUSHF and POPF"}]},{"id":"OcaX_wr3gHE","title":"PUSH and POP Instructions in 8086: Understanding Stack Memory","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:35","end":"11:09","covers":"worked PUSH and POP example"}]},{"id":"cMZ6xQX6rMs","title":"Assembler Directives/Pseudo Codes in 8086 Microprocessor | 8086 Programming","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"20:50","end":"21:18","covers":"NEAR and FAR"}]}],
"2021-1c":[{"id":"p37tImh9tMg","title":"Memory Segmentation in 8086 Microprocessor Part-1 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"3:45","end":"5:50","covers":"code, data, stack and extra segments"}]},{"id":"Do30VvR2TqA","title":"Memory Segmentation in 8086 Microprocessor: Basics and Overview","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"2:01","end":"8:20","covers":"basics of segmentation"},{"start":"15:32","end":"17:15","covers":"advantages of segmentation"}]}],
"2021-2a":[{"id":"HHtenX9ux8s","title":"Introduction to 8086 Instruction format | Machine Code of an Instruction with example part-1|Bangla","ch":"CSE Family","teacher":"CSE Family","segments":[{"start":"2:50","end":"12:47","covers":"instruction format, REG, MOD and R/M for MOV"}]},{"id":"K7pQlVQdb0U","title":"Assembly to Machine Code Conversion in 8086 microprocessor|| how to convert assembly into machine","ch":"Learn Online","teacher":"Learn Online","noembed":true,"segments":[{"start":"9:33","end":"29:09","covers":"assembly to machine code, worked examples"}]}],
"2021-3a":[{"id":"XiE19xIWqwc","title":"IEEE 754 Single Precision 32-bit Floating Point Format: Steps, Format, and Example","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:42","end":"13:12","covers":"single precision: steps, format, worked example"}]},{"id":"WME1IkIHewU","title":"IEEE 754 Double Precision 64-bit Floating Point Format: Steps, Format, and Example","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:45","end":"12:09","covers":"double precision: steps, format, worked example"}]}],
"2021-3b":[{"id":"WsTG1HrMBwM","title":"Direct Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"7:05","covers":"direct addressing"}]},{"id":"hadH4RBMmfw","title":"Indirect Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"11:15","covers":"indirect modes and how the offset is made"}]}],
"2021-4a":[{"id":"D3S_J-KaJCU","title":"PIN Diagram of 8086 Microprocessor: Configuration and Functions Explained | 8086","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:19","end":"6:37","covers":"BHE"},{"start":"13:29","end":"14:02","covers":"TEST"}]},{"id":"l5Ba6D52Qjo","title":"LOCK Signal in 8086 Microprocessor: Detailed Overview and Examples","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:13","end":"9:15","covers":"LOCK pin and LOCK prefix"}]}],
"2021-4c":[{"id":"6JlV3Eq9IDc","title":"MACRO vs Procedure in Microprocessor 8086: Key Differences Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:13","end":"2:41","covers":"procedure with CALL and RET"}]},{"id":"o47DAQza9TE","title":"Data Transfer Instructions in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"4:30","end":"8:50","covers":"PUSH and POP with SP"}]}],
"2021-6b":[{"id":"cMZ6xQX6rMs","title":"Assembler Directives/Pseudo Codes in 8086 Microprocessor | 8086 Programming","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:18","end":"2:37","covers":"what assembler directives are"}]}],
"2021-6c":[{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:55","end":"4:56","covers":"control word bits"}]},{"id":"D9baeIvRXZo","title":"8255 Programming Guide: Control Word, Interfacing, and Addressing Details","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"2:15","end":"4:53","covers":"finding a control word"}]}],
"2020-1a":[{"id":"UwZv1TeAzyI","title":"Memory Segmentation in 8086 Microprocessor Part-2 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"3:20","covers":"segment registers"}]},{"id":"Do30VvR2TqA","title":"Memory Segmentation in 8086 Microprocessor: Basics and Overview","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"8:20","end":"13:54","covers":"physical address: rule and two worked examples"}]}],
"2020-2a":[{"id":"SJa4mQUU7pI","title":"Immediate Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"4:35","covers":"immediate addressing"}]},{"id":"kpk0IsEDNq4","title":"Register Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:25","end":"4:00","covers":"register addressing"}]},{"id":"WsTG1HrMBwM","title":"Direct Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"7:05","covers":"direct addressing"}]},{"id":"hadH4RBMmfw","title":"Indirect Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"11:15","covers":"indirect modes and how the offset is made"}]}],
"2020-2b":[{"id":"a5aFYiNG7Go","title":"Minimum Mode of 8086 Microprocessor: Basics and Overview","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:15","end":"11:55","covers":"minimum mode: control signals, clock, interrupts, DMA"}]},{"id":"HDamllQXNOA","title":"Maximum Mode in 8086 Microprocessor: MN/MX Signal and Coprocessor in Maximum Mode","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:12","end":"11:26","covers":"maximum mode"}]}],
"2020-2c":[{"id":"qigLrccx3Rk","title":"Hardware Interrupts and Interrupt Priority in 8086 Microprocessor | Interrupt Controller","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"8:38","end":"11:11","covers":"interrupt priority"}]}],
"2020-3c":[{"id":"HHtenX9ux8s","title":"Introduction to 8086 Instruction format | Machine Code of an Instruction with example part-1|Bangla","ch":"CSE Family","teacher":"CSE Family","segments":[{"start":"2:50","end":"12:47","covers":"instruction format, REG, MOD and R/M for MOV"}]},{"id":"K7pQlVQdb0U","title":"Assembly to Machine Code Conversion in 8086 microprocessor|| how to convert assembly into machine","ch":"Learn Online","teacher":"Learn Online","noembed":true,"segments":[{"start":"9:33","end":"29:09","covers":"assembly to machine code, worked examples"}]},{"id":"Hd4b0yT8s6M","title":"I/O Addressing Mode : IN and OUT Explained in Hindi l 8086 Microprocessor","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:00","end":"7:30","covers":"IN and OUT"}]}],
"2020-4c":[{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:55","end":"4:56","covers":"control word bits"}]}],
"2020-6c":[{"id":"lrT9Bl0MCXQ","title":"Hyper Threading Explained","ch":"PowerCert Animated Videos","teacher":"PowerCert Animated Videos","segments":[{"start":"0:00","end":"4:19","covers":"what hyper-threading is and what it is good for"}]}],
"2019-1a":[{"id":"o47DAQza9TE","title":"Data Transfer Instructions in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"4:30","end":"8:50","covers":"PUSH and POP with SP"},{"start":"8:50","end":"10:30","covers":"PUSHF and POPF"}]},{"id":"OcaX_wr3gHE","title":"PUSH and POP Instructions in 8086: Understanding Stack Memory","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:35","end":"11:09","covers":"worked PUSH and POP example"}]}],
"2019-1b":[{"id":"hadH4RBMmfw","title":"Indirect Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"11:15","covers":"indirect modes and how the offset is made"}]},{"id":"WsTG1HrMBwM","title":"Direct Addressing Mode in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"7:05","covers":"direct addressing"}]}],
"2019-1c":[{"id":"c8IQP8juPes","title":"8086 Architecture Part-1 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"4:10","end":"8:45","covers":"6 byte instruction queue"}]},{"id":"D3cYktHYL1c","title":"Pipelining in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:25","end":"8:20","covers":"why pipelining makes 8086 faster"}]}],
"2019-1d":[{"id":"VjnK1DqVtYA","title":"Logical Instructions in 8086 Microprocessor Part-1 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"2:30","end":"6:50","covers":"AND"}]},{"id":"BJWoxr4gTf8","title":"Logical Instructions in 8086 Microprocessor Part-2 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"4:20","end":"5:45","covers":"TEST"}]}],
"2019-2a":[{"id":"NtYq-ZeV78U","title":"Interrupt Vector Table (IVT) in 8086 Microprocessor: Addressing and Details","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:34","end":"9:44","covers":"types 0 to 4"}]}],
"2019-2b":[{"id":"HHtenX9ux8s","title":"Introduction to 8086 Instruction format | Machine Code of an Instruction with example part-1|Bangla","ch":"CSE Family","teacher":"CSE Family","segments":[{"start":"2:50","end":"12:47","covers":"instruction format, REG, MOD and R/M for MOV"}]},{"id":"K7pQlVQdb0U","title":"Assembly to Machine Code Conversion in 8086 microprocessor|| how to convert assembly into machine","ch":"Learn Online","teacher":"Learn Online","noembed":true,"segments":[{"start":"9:33","end":"29:09","covers":"assembly to machine code, worked examples"}]}],
"2019-2c":[{"id":"UwZv1TeAzyI","title":"Memory Segmentation in 8086 Microprocessor Part-2 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"3:20","covers":"segment registers"},{"start":"3:20","end":"7:55","covers":"IP, SP, BP, SI, DI give the offset"}]},{"id":"Do30VvR2TqA","title":"Memory Segmentation in 8086 Microprocessor: Basics and Overview","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"8:20","end":"13:54","covers":"physical address: rule and two worked examples"}]}],
"2019-3c":[{"id":"XiE19xIWqwc","title":"IEEE 754 Single Precision 32-bit Floating Point Format: Steps, Format, and Example","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:42","end":"13:12","covers":"single precision: steps, format, worked example"}]},{"id":"WME1IkIHewU","title":"IEEE 754 Double Precision 64-bit Floating Point Format: Steps, Format, and Example","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:45","end":"12:09","covers":"double precision: steps, format, worked example"}]}],
"2019-4a":[{"id":"o47DAQza9TE","title":"Data Transfer Instructions in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:30","end":"4:30","covers":"MOV"}]},{"id":"8LXxrFvMi6w","title":"Arithmetic Instructions in 8086 Microprocessor Part-1 Explained with Examples in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:30","end":"3:30","covers":"ADD"}]},{"id":"ZG7HnAW8rRY","title":"Arithmetic Instructions in 8086 Microprocessor Part-2 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:30","end":"3:30","covers":"MUL"}]}],
"2019-4c":[{"id":"X50H1Hh4dBo","title":"Flag Register in Microprocessor 8086 | Status Register of 8086 | Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:58","end":"5:15","covers":"each flag of 8086"},{"start":"5:15","end":"8:19","covers":"flag register layout, status and control flags"}]}],
"2019-5a":[{"id":"VAemsD_yjrw","title":"8255 Mode 1 Input Handshake","ch":"LEARN AND GROW","teacher":"LEARN AND GROW","lang":"Hindi","segments":[{"start":"1:20","end":"4:00","covers":"STB, IBF, INTE, INTR of port A"},{"start":"6:40","end":"8:50","covers":"timing of mode 1 input"}]}],
"2019-5c":[{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:55","end":"4:56","covers":"control word bits"}]},{"id":"D9baeIvRXZo","title":"8255 Programming Guide: Control Word, Interfacing, and Addressing Details","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"2:15","end":"4:53","covers":"finding a control word"}]}],
"2019-5d":[{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"4:56","end":"7:04","covers":"BSR mode"}]}],
"2019-7a":[{"id":"vQb_w2xnw_Q","title":"Modes of 8254 Programmable Interval Timer: Control Word and Operational Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"4:11","end":"6:44","covers":"mode 0"},{"start":"9:15","end":"10:59","covers":"mode 2"}]}],
"2019-7c":[{"id":"pQ22i8WiBiw","title":"Comparision Of 80286,80386,80486 and Pentium Processors","ch":"Vinay","teacher":"Vinay","segments":[{"start":"1:13","end":"10:27","covers":"80286, 80386, 80486 and Pentium in one table (80186 is not in it)"}]}],
"2018-1c":[{"id":"kZnk6zvngCw","title":"Programming Model of 8086 Microprocessor: Registers and Overview | Microprocessor 8086","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"3:38","end":"7:40","covers":"segment registers and offset pointers"}]},{"id":"OcaX_wr3gHE","title":"PUSH and POP Instructions in 8086: Understanding Stack Memory","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:18","end":"3:52","covers":"stack memory, SP and SS"}]}],
"2018-1d":[{"id":"cMZ6xQX6rMs","title":"Assembler Directives/Pseudo Codes in 8086 Microprocessor | 8086 Programming","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"9:56","end":"14:37","covers":"DB, DW, DD, DQ, DT and EQU"}]}],
"2018-2b":[{"id":"o47DAQza9TE","title":"Data Transfer Instructions in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:30","end":"4:30","covers":"MOV"}]},{"id":"8LXxrFvMi6w","title":"Arithmetic Instructions in 8086 Microprocessor Part-1 Explained with Examples in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:30","end":"3:30","covers":"ADD"}]},{"id":"ZG7HnAW8rRY","title":"Arithmetic Instructions in 8086 Microprocessor Part-2 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:30","end":"3:30","covers":"MUL"}]}],
"2018-3a":[{"id":"o47DAQza9TE","title":"Data Transfer Instructions in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"4:30","end":"8:50","covers":"PUSH and POP with SP"},{"start":"8:50","end":"10:30","covers":"PUSHF and POPF"}]},{"id":"OcaX_wr3gHE","title":"PUSH and POP Instructions in 8086: Understanding Stack Memory","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:35","end":"11:09","covers":"worked PUSH and POP example"}]}],
"2018-3b":[{"id":"XiE19xIWqwc","title":"IEEE 754 Single Precision 32-bit Floating Point Format: Steps, Format, and Example","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:42","end":"13:12","covers":"single precision: steps, format, worked example"}]},{"id":"WME1IkIHewU","title":"IEEE 754 Double Precision 64-bit Floating Point Format: Steps, Format, and Example","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:45","end":"12:09","covers":"double precision: steps, format, worked example"}]}],
"2018-3c":[{"id":"qigLrccx3Rk","title":"Hardware Interrupts and Interrupt Priority in 8086 Microprocessor | Interrupt Controller","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"8:38","end":"11:11","covers":"interrupt priority"}]},{"id":"sIRg_dp47OU","title":"Interrupts in 8086 Microprocessor Part-2 Explained in detail (Hindi)","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"3:10","end":"9:40","covers":"interrupt vector table, address = type x 4"}]}],
"2018-4c":[{"id":"A6GD83oDSu8","title":"Interrupt Service Routine (ISR) and Execution in 8086 Microprocessor: Detailed Steps | 8086","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:54","end":"12:42","covers":"how 8086 goes to the ISR and comes back"}]},{"id":"sIRg_dp47OU","title":"Interrupts in 8086 Microprocessor Part-2 Explained in detail (Hindi)","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"6:40","end":"9:40","covers":"address = type x 4, IP first and then CS"}]}],
"2018-5d":[{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"4:56","end":"7:04","covers":"BSR mode"}]}],
"2018-6a":[{"id":"35iLTlQspKU","title":"8253/54 Programmable Interval Timer: Block Diagram, Features, and Control Word Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:27","end":"8:49","covers":"block diagram of 8254"}]},{"id":"vQb_w2xnw_Q","title":"Modes of 8254 Programmable Interval Timer: Control Word and Operational Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"4:11","end":"16:05","covers":"modes 0 to 5"}]}],
"2018-6b":[{"id":"vQb_w2xnw_Q","title":"Modes of 8254 Programmable Interval Timer: Control Word and Operational Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"12:58","end":"13:49","covers":"mode 4"},{"start":"13:49","end":"16:05","covers":"mode 5"}]}],
"2018-7a":[{"id":"GPpYzCk38VI","title":"8259 Programmable Interrupt Controller: Block Diagram and Working Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"4:32","end":"7:58","covers":"IRR, ISR, IMR and priority resolver"}]}],
"2017-1a":[{"id":"l5Ba6D52Qjo","title":"LOCK Signal in 8086 Microprocessor: Detailed Overview and Examples","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:13","end":"9:15","covers":"LOCK pin and LOCK prefix"}]}],
"2017-1c":[{"id":"o47DAQza9TE","title":"Data Transfer Instructions in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:30","end":"4:30","covers":"MOV"}]},{"id":"8LXxrFvMi6w","title":"Arithmetic Instructions in 8086 Microprocessor Part-1 Explained with Examples in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"6:20","end":"8:00","covers":"SUB"}]}],
"2017-2d":[{"id":"HHtenX9ux8s","title":"Introduction to 8086 Instruction format | Machine Code of an Instruction with example part-1|Bangla","ch":"CSE Family","teacher":"CSE Family","segments":[{"start":"2:50","end":"12:47","covers":"instruction format, REG, MOD and R/M for MOV"}]},{"id":"K7pQlVQdb0U","title":"Assembly to Machine Code Conversion in 8086 microprocessor|| how to convert assembly into machine","ch":"Learn Online","teacher":"Learn Online","noembed":true,"segments":[{"start":"9:33","end":"29:09","covers":"assembly to machine code, worked examples"}]}],
"2017-3b":[{"id":"yIDQIrh7QRU","title":"Instruction sets of 8087 Math Coprocessors","ch":"Electronics Tutorial","teacher":"Electronics Tutorial","segments":[{"start":"9:47","end":"18:42","covers":"8087 arithmetic and constant instructions"}]}],
"2017-3d":[{"id":"D3S_J-KaJCU","title":"PIN Diagram of 8086 Microprocessor: Configuration and Functions Explained | 8086","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"9:16","end":"10:08","covers":"MN/MX pin"},{"start":"10:08","end":"11:46","covers":"READY"}]}],
"2017-4d":[{"id":"gTloFC8-nh8","title":"Direct Memory Access (DMA): Working, IO Transfer Modes, and Timing Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:35","end":"9:03","covers":"how DMA works"},{"start":"9:03","end":"11:39","covers":"cycle stealing and burst mode (not transparent mode)"}]}],
"2017-5c":[{"id":"CNcv-vdkv4I","title":"System Buses : Address, Data and Control Bus Explained in Hindi l Microprocessor Series","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:50","end":"8:20","covers":"CPU, memory and I/O joined by address, data and control bus"}]}],
"2017-6d":[{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"4:56","end":"7:04","covers":"BSR mode"},{"start":"7:54","end":"11:17","covers":"mode 0, mode 1, mode 2"}]}],
"2017-7a":[{"id":"35iLTlQspKU","title":"8253/54 Programmable Interval Timer: Block Diagram, Features, and Control Word Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:27","end":"8:49","covers":"block diagram of 8254"}]},{"id":"vQb_w2xnw_Q","title":"Modes of 8254 Programmable Interval Timer: Control Word and Operational Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"4:11","end":"16:05","covers":"modes 0 to 5"}]}],
"2017-7b":[{"id":"GPpYzCk38VI","title":"8259 Programmable Interrupt Controller: Block Diagram and Working Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:28","end":"3:19","covers":"features of 8259"},{"start":"11:24","end":"17:25","covers":"working of 8259 step by step"}]}],
"2017-8a":[{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:55","end":"4:56","covers":"control word bits"},{"start":"4:56","end":"7:04","covers":"BSR mode"}]}],
"2017-8b":[{"id":"GPpYzCk38VI","title":"8259 Programmable Interrupt Controller: Block Diagram and Working Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"4:32","end":"7:58","covers":"IRR, ISR, IMR and priority resolver"}]}],
"2016-1b":[{"id":"p37tImh9tMg","title":"Memory Segmentation in 8086 Microprocessor Part-1 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"3:45","end":"5:50","covers":"code, data, stack and extra segments"}]},{"id":"Do30VvR2TqA","title":"Memory Segmentation in 8086 Microprocessor: Basics and Overview","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"2:01","end":"8:20","covers":"basics of segmentation"}]}],
"2016-1c":[{"id":"ZG7HnAW8rRY","title":"Arithmetic Instructions in 8086 Microprocessor Part-2 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"4:50","end":"8:00","covers":"DIV"}]},{"id":"8LXxrFvMi6w","title":"Arithmetic Instructions in 8086 Microprocessor Part-1 Explained with Examples in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"6:20","end":"8:00","covers":"SUB"}]},{"id":"VjnK1DqVtYA","title":"Logical Instructions in 8086 Microprocessor Part-1 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"2:30","end":"6:50","covers":"AND"}]}],
"2016-2c":[{"id":"yIDQIrh7QRU","title":"Instruction sets of 8087 Math Coprocessors","ch":"Electronics Tutorial","teacher":"Electronics Tutorial","segments":[{"start":"9:47","end":"18:42","covers":"8087 arithmetic and constant instructions"}]}],
"2016-3b":[{"id":"o47DAQza9TE","title":"Data Transfer Instructions in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"4:30","end":"8:50","covers":"PUSH and POP with SP"},{"start":"8:50","end":"10:30","covers":"PUSHF and POPF"}]},{"id":"OcaX_wr3gHE","title":"PUSH and POP Instructions in 8086: Understanding Stack Memory","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:35","end":"11:09","covers":"worked PUSH and POP example"}]}],
"2016-3d":[{"id":"e9DQoYnHASE","title":"FACTORIAL PROGRAM BY RECURSION  IN 8086 PROGRAMMING","ch":"Digital Megatrends","teacher":"Digital Megatrends","segments":[{"start":"1:30","end":"13:00","covers":"recursive factorial with the stack at each call"}]},{"id":"6JlV3Eq9IDc","title":"MACRO vs Procedure in Microprocessor 8086: Key Differences Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:13","end":"2:41","covers":"procedure with CALL and RET"}]}],
"2015-4a":[{"id":"UwZv1TeAzyI","title":"Memory Segmentation in 8086 Microprocessor Part-2 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:15","end":"3:20","covers":"segment registers"}]},{"id":"o47DAQza9TE","title":"Data Transfer Instructions in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"4:30","end":"8:50","covers":"PUSH and POP with SP"}]}],
"2015-5a":[{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"7:54","end":"11:17","covers":"mode 0, mode 1, mode 2"}]}],
"2015-5c":[{"id":"Tb4zIZYTdLk","title":"DMA(Direct Memory Access) in 8085 Microprocessor Explained in Hindi l Microprocessor Series","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:40","end":"5:00","covers":"why DMA, HOLD and HLDA"}]},{"id":"gTloFC8-nh8","title":"Direct Memory Access (DMA): Working, IO Transfer Modes, and Timing Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"9:03","end":"11:39","covers":"cycle stealing and burst mode (not transparent mode)"}]}],
"2015-6a":[{"id":"GPpYzCk38VI","title":"8259 Programmable Interrupt Controller: Block Diagram and Working Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"3:19","end":"11:24","covers":"all blocks of 8259"}]}],
"2015-6b":[{"id":"1jNwskOqkDE","title":"Architecture of 8087 Math Coprocessor - 8087 Math Coprocessor - Microprocessor","ch":"Ekeeda","teacher":"Ekeeda","segments":[{"start":"11:27","end":"20:49","covers":"8087 status register"},{"start":"25:10","end":"34:51","covers":"8087 control register"}]}],
"2015-7a":[{"id":"vQb_w2xnw_Q","title":"Modes of 8254 Programmable Interval Timer: Control Word and Operational Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"4:11","end":"16:05","covers":"modes 0 to 5"}]}]
};
// Clips for one part of an answer. Key = heading of the part, or the name of the slide picture.
window.QSEC={
"2025-2b":{"part1internalstructureof8086":{"id":"c8IQP8juPes","title":"8086 Architecture Part-1 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:40","end":"4:10","covers":"BIU and EU, segment registers, physical address"}]},"part25391andoverflow":{"id":"c3naLdNPZls","title":"Flag Register : Overflow Flag Explained with Examples in Hindi l 8086 Microprocessor","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"2:20","end":"7:20","covers":"signed range and two worked additions with OF"}]},"a20252b3":{"id":"c3naLdNPZls","title":"Flag Register : Overflow Flag Explained with Examples in Hindi l 8086 Microprocessor","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"2:20","end":"7:20","covers":"signed range and two worked additions with OF"}]}},
"2025-4c":{"workedanswer5767":{"id":"XiE19xIWqwc","title":"IEEE 754 Single Precision 32-bit Floating Point Format: Steps, Format, and Example","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:42","end":"13:12","covers":"single precision: steps, format, worked example"}]},"a20254c2":{"id":"WME1IkIHewU","title":"IEEE 754 Double Precision 64-bit Floating Point Format: Steps, Format, and Example","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:45","end":"12:09","covers":"double precision: steps, format, worked example"}]}},
"2025-6c":{"b20227a1":{"id":"vQb_w2xnw_Q","title":"Modes of 8254 Programmable Interval Timer: Control Word and Operational Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"10:59","end":"12:58","covers":"mode 3"}]},"b20197a1":{"id":"vQb_w2xnw_Q","title":"Modes of 8254 Programmable Interval Timer: Control Word and Operational Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"4:11","end":"6:44","covers":"mode 0"}]},"b20256c1":{"id":"vQb_w2xnw_Q","title":"Modes of 8254 Programmable Interval Timer: Control Word and Operational Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"4:11","end":"6:44","covers":"mode 0"}]}},
"2025-8b":{"b20258b1":{"id":"4RSUYXQm8Fc","title":"Linear Search Algorithm Explained With Solved Example in Hindi l Design And Analysis Of Algorithm","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:00","end":"9:11","covers":"whole video: linear search with an example"}]},"b20238a2":{"id":"XcNSTJgG604","title":"Binary Search Algorithm Part-1 Explained With Solved Example in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:00","end":"9:01","covers":"whole video: binary search with an example"}]}},
"2025-5b":{"b2023o5a1":{"id":"JCAjbuvvXbA","title":"8255 Programmable Peripheral Interface: Block Diagram and Working Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"3:59","end":"10:37","covers":"block diagram of 8255"}]},"b20204c1":{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:55","end":"4:56","covers":"control word bits"}]}},
"2025-5c":{"b20255c1":{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:55","end":"4:56","covers":"control word bits"}]},"b20248a1":{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:55","end":"4:56","covers":"control word bits"}]},"b20195d1":{"id":"la-EoWUcSp4","title":"Control Word and Modes of 8255: BSR Mode, IO Modes, and Detailed Mode 0, 1, & 2","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"4:56","end":"7:04","covers":"BSR mode"}]}},
"2024-1a":{"a20241a2":{"id":"c3naLdNPZls","title":"Flag Register : Overflow Flag Explained with Examples in Hindi l 8086 Microprocessor","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"2:20","end":"7:20","covers":"signed range and two worked additions with OF"}]}},
"2024-1b":{"a20241b1":{"id":"16EApk2NrtM","title":"Interrupts in 8086 Microprocessor: Types and Functions Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"3:40","end":"8:53","covers":"types of interrupts in 8086"}]},"a20241b2":{"id":"sIRg_dp47OU","title":"Interrupts in 8086 Microprocessor Part-2 Explained in detail (Hindi)","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"3:10","end":"9:40","covers":"interrupt vector table, address = type x 4"}]},"a20241b3":{"id":"sIRg_dp47OU","title":"Interrupts in 8086 Microprocessor Part-2 Explained in detail (Hindi)","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"3:10","end":"9:40","covers":"interrupt vector table, address = type x 4"}]}},
"2024-1c":{"a20241c1":{"id":"kZnk6zvngCw","title":"Programming Model of 8086 Microprocessor: Registers and Overview | Microprocessor 8086","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:08","end":"3:38","covers":"general purpose registers"}]},"a20241c3":{"id":"UwZv1TeAzyI","title":"Memory Segmentation in 8086 Microprocessor Part-2 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"3:20","end":"7:55","covers":"IP, SP, BP, SI, DI give the offset"}]}},
"2024-2a":{"a20242a1":{"id":"Tb4zIZYTdLk","title":"DMA(Direct Memory Access) in 8085 Microprocessor Explained in Hindi l Microprocessor Series","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:40","end":"5:00","covers":"why DMA, HOLD and HLDA"}]},"a20242a2":{"id":"gTloFC8-nh8","title":"Direct Memory Access (DMA): Working, IO Transfer Modes, and Timing Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"9:03","end":"11:39","covers":"cycle stealing and burst mode (not transparent mode)"}]}},
"2024-3b":{"a20243b1":{"id":"X50H1Hh4dBo","title":"Flag Register in Microprocessor 8086 | Status Register of 8086 | Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:58","end":"5:15","covers":"each flag of 8086"}]},"a20243b3":{"id":"X50H1Hh4dBo","title":"Flag Register in Microprocessor 8086 | Status Register of 8086 | Basics","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:15","end":"8:19","covers":"flag register layout, status and control flags"}]}},
"2024-3c":{"a20243c1":{"id":"NtYq-ZeV78U","title":"Interrupt Vector Table (IVT) in 8086 Microprocessor: Addressing and Details","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:34","end":"6:15","covers":"type 0: divide error"}]},"a20243c2":{"id":"A6GD83oDSu8","title":"Interrupt Service Routine (ISR) and Execution in 8086 Microprocessor: Detailed Steps | 8086","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:54","end":"12:42","covers":"how 8086 goes to the ISR and comes back"}]}},
"2024-4c":{"a20244c2":{"id":"o47DAQza9TE","title":"Data Transfer Instructions in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"4:30","end":"8:50","covers":"PUSH and POP with SP"}]}},
"2024-6c":{"b20246c1":{"id":"D78RexTIuKk","title":"Status Register of ATmega32 Microcontroller: Detailed Overview and Functions","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:13","end":"8:15","covers":"AVR status register bits"}]}},
"2024-7b":{"b20247b1":{"id":"g-wYLY-li9g","title":"Editor, Compiler, Assembler, Linker, and Loader: Understanding Their Roles and Functions","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:15","end":"3:51","covers":"from source file to object file to executable file"}]},"b20247b2":{"id":"g-wYLY-li9g","title":"Editor, Compiler, Assembler, Linker, and Loader: Understanding Their Roles and Functions","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"6:26","end":"8:47","covers":"linker and loader"}]},"b20247b3":{"id":"g-wYLY-li9g","title":"Editor, Compiler, Assembler, Linker, and Loader: Understanding Their Roles and Functions","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"6:26","end":"8:47","covers":"linker and loader"}]}},
"2023-1b":{"a20231b1":{"id":"c8IQP8juPes","title":"8086 Architecture Part-1 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"1:40","end":"4:10","covers":"BIU and EU, segment registers, physical address"}]},"a20231b3":{"id":"c8IQP8juPes","title":"8086 Architecture Part-1 Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"4:10","end":"8:45","covers":"6 byte instruction queue"}]}},
"2023-5b":{"b20245b1":{"id":"lrT9Bl0MCXQ","title":"Hyper Threading Explained","ch":"PowerCert Animated Videos","teacher":"PowerCert Animated Videos","segments":[{"start":"0:00","end":"4:19","covers":"what hyper-threading is and what it is good for"}]},"b20247b2":{"id":"g-wYLY-li9g","title":"Editor, Compiler, Assembler, Linker, and Loader: Understanding Their Roles and Functions","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"6:26","end":"8:47","covers":"linker and loader"}]}},
"2023-7a":{"b20237a1":{"id":"pQ22i8WiBiw","title":"Comparision Of 80286,80386,80486 and Pentium Processors","ch":"Vinay","teacher":"Vinay","segments":[{"start":"1:13","end":"10:27","covers":"80286, 80386, 80486 and Pentium in one table (80186 is not in it)"}]},"b20237a2":{"id":"GPpYzCk38VI","title":"8259 Programmable Interrupt Controller: Block Diagram and Working Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:28","end":"3:19","covers":"features of 8259"}]}},
"2023-7c":{"b20237c1":{"id":"D78RexTIuKk","title":"Status Register of ATmega32 Microcontroller: Detailed Overview and Functions","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"8:15","end":"9:44","covers":"worked: C, H and Z after 38H + 2FH"}]},"b20237c2":{"id":"D78RexTIuKk","title":"Status Register of ATmega32 Microcontroller: Detailed Overview and Functions","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:13","end":"8:15","covers":"AVR status register bits"}]}},
"2023-8a":{"b20238a2":{"id":"XcNSTJgG604","title":"Binary Search Algorithm Part-1 Explained With Solved Example in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"0:00","end":"9:01","covers":"whole video: binary search with an example"}]}},
"2022-2c":{"a20241b1":{"id":"16EApk2NrtM","title":"Interrupts in 8086 Microprocessor: Types and Functions Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"3:40","end":"8:53","covers":"types of interrupts in 8086"}]},"a20243c1":{"id":"NtYq-ZeV78U","title":"Interrupt Vector Table (IVT) in 8086 Microprocessor: Addressing and Details","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"5:34","end":"6:15","covers":"type 0: divide error"}]}},
"2022-3b":{"a20223b2":{"id":"o47DAQza9TE","title":"Data Transfer Instructions in 8086 Microprocessor Explained in Hindi","ch":"5 Minutes Engineering","teacher":"5 Minutes Engineering","lang":"Hindi","segments":[{"start":"4:30","end":"8:50","covers":"PUSH and POP with SP"}]}},
"2021-8a":{"b20227b2":{"id":"OdU-QpBbB1M","title":"RISC vs CISC: Comparing Parameters and Features","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"0:57","end":"9:42","covers":"RISC vs CISC, point by point"}]},"b20218a2":{"id":"Bna8wk8q_Qw","title":"Read Back command for 8254 PIT","ch":"Hemant kumar vijayvergia","teacher":"Hemant kumar vijayvergia","lang":"English","segments":[{"start":"0:40","end":"10:21","covers":"read back command, latching, status byte"}]}},
"2022-8a":{"b20237a1":{"id":"pQ22i8WiBiw","title":"Comparision Of 80286,80386,80486 and Pentium Processors","ch":"Vinay","teacher":"Vinay","segments":[{"start":"1:13","end":"10:27","covers":"80286, 80386, 80486 and Pentium in one table (80186 is not in it)"}]},"b20237a2":{"id":"GPpYzCk38VI","title":"8259 Programmable Interrupt Controller: Block Diagram and Working Explained","ch":"Engineering Funda","teacher":"Engineering Funda","segments":[{"start":"1:28","end":"3:19","covers":"features of 8259"}]}}
};
