// 网站内容（一字不改，来自作品集 PDF）。以后改内容只改这个文件。
PF.projects=[
 {
  "n": "01",
  "t": "Autonomous Cargo Rover",
  "key": "90% tracking accuracy",
  "tags": [
   "STM32",
   "C",
   "PID"
  ],
  "sum": "A 4-wheel autonomous rover that does the repetitive travel in place of a person.",
  "cover": {
   "src": "img/rover-06-card.jpg",
   "wh": [
    1100,
    1061
   ],
   "cap": ""
  },
  "vid": "https://drive.google.com/file/d/1sU7qgJzci6bIUDMAkiBn783-YwMeRXt6/view?usp=drive_link",
  "vidPrev": {
   "src": "img/rover-06.jpg",
   "wh": [
    1643,
    1585
   ],
   "cap": ""
  },
  "vidCap": "Watch the demo · 2 min",
  "vidName": "4WD Autonomous Cargo Rover Full Demo Scene.mp4",
  "top": [
   {
    "src": "img/rover-01.jpg",
    "wh": [
     318,
     242
    ],
    "cap": "The rover, fully assembled: ultrasonic and IR sensors up front, the power unit in the middle, and the cargo storage unit at the back."
   },
   {
    "src": "img/rover-02.jpg",
    "wh": [
     321,
     242
    ],
    "cap": "The cargo funnel, 3D-printed and fit-tested."
   },
   {
    "src": "img/rover-03.jpg",
    "wh": [
     281,
     260
    ],
    "cap": "CAD model of the funnel, showing how the door, storage unit, and cargo interact."
   },
   {
    "src": "img/rover-04.jpg",
    "wh": [
     356,
     260
    ],
    "cap": "CAD model of the station and pole system that triggers cargo release."
   }
  ],
  "problem": "At my warehouse job at Browns Inc., moving items between storage areas was done entirely by workers, which is physically tiring and increases the risk of accidents (dropped loads, collision with other vehicles) over a full shift.",
  "solution": "A 4-wheel autonomous rover that does the repetitive travel in place of a person. It follows a taped path, reads a junction, avoids obstacles, and docks itself at a fixed station to drop off cargo. It helps create a safer, more efficient working environment.",
  "role": [
   "I designed the mechanical system that stores, releases, and hands off the cargo, and I set the interface boundary between the build's two sides. I also managed the schedule: when the 3D printer's earliest slot landed weeks later than planned, I rebuilt the whole build order around that date instead of assuming it would move. Firmware for sensing and control was written in C on an STM32 microcontroller. I wrote a shared spec document that tracked every interface decision as it changed, so neither side had to guess what the other expected."
  ],
  "hl": [
   "4-wheel differential drive with closed-loop velocity control (encoder feedback)",
   "Dual-IR line following with digital junction detection (entry marker + stop bar)",
   "Gyro-referenced turning and heading correction (MPU-6050)",
   "Servo + ultrasonic radar for obstacle scanning, with a tiered fault system (sensor-fault alarm)",
   "Cargo door and funnel mechanism, designed against several coupled geometric constraints"
  ],
  "extraTitle": "Early Development",
  "extra": [
   {
    "src": "img/rover-05.jpg",
    "wh": [
     778,
     598
    ],
    "cap": "The rover's core features assembled, before the sensor stack and 3D-printed parts were added."
   },
   {
    "src": "img/rover-06.jpg",
    "wh": [
     1643,
     1585
    ],
    "cap": "The chassis before the 3D-printed body parts were added, during wiring and bring-up testing."
   },
   {
    "src": "img/rover-07.jpg",
    "wh": [
     478,
     889
    ],
    "cap": "An LCD screen tested for on-board status display, later dropped since the STM32 board didn't have enough free pins to drive it."
   },
   {
    "src": "img/rover-08.jpg",
    "wh": [
     702,
     513
    ],
    "cap": "An early station design with a tower beside it to mount the cover and servo, dropped once it proved redundant to the final design."
   }
  ],
  "chList": [
   "Junction detection with pink tape broke immediately, because a threshold I calibrated in daylight meant nothing at night. I put a multimeter on the sensor's raw output pin and saw the voltage drop below 0V near pink tape, and a board that can't read negative voltage just reports zero regardless of the real value. I wired a second sensor independently and it failed the same way.",
   "I then switched to white tape, which failed for a different reason. At 940nm the tape is translucent, so the sensor read straight through it to the floor no matter how many layers I stacked. Grayscale swatches I printed failed the same way, since dye-based ink is transparent at that wavelength too.",
   "The fix I landed on was to signal a junction with the same black tape as the guide rail: I placed two lines in parallel so the car always reads the same pattern on both sensors (dark tape → floor → dark tape). The lesson: test the signal before writing the code. When two independent sensors fail on the same material, the problem is the environment rather than the hardware."
  ],
  "chPics": [],
  "result": [
   "Across repeated test runs, the rover followed the line reliably, reaching 90% tracking accuracy. Tuning continued after initial testing: I re-tuned the PID turning gain specifically for a track with continuous semi-circular turns, to balance speed, accuracy, and reliability. The full run is captured in the demo video above."
  ],
  "stats": [
   [
    "90",
    "%",
    "tracking accuracy",
    "90,100,20"
   ]
  ],
  "resPics": [
   {
    "src": "img/rover-09.jpg",
    "wh": [
     745,
     1330
    ],
    "cap": "Top-down view of the test track: the taped path, junction markers, and obstacle used to validate line following and turning accuracy."
   }
  ],
  "links": [
   [
    "Video",
    "4WD Autonomous Cargo Rover Full Demo Scene.mp4",
    "https://drive.google.com/file/d/1sU7qgJzci6bIUDMAkiBn783-YwMeRXt6/view?usp=drive_link"
   ],
   [
    "Code",
    "https://github.com/Jieyang114514/STM32_Smart_Vehicle_Summer_Project_2026.git",
    "https://github.com/Jieyang114514/STM32_Smart_Vehicle_Summer_Project_2026.git"
   ]
  ]
 },
 {
  "n": "02",
  "t": "VEX Colour Sorting Gantry",
  "sub": "MTE 100, Fall 2026",
  "key": "met all 8 requirements",
  "tags": [
   "C++",
   "VEX IQ"
  ],
  "sum": "We built an autonomous VEX IQ gantry.",
  "cover": {
   "src": "img/vex-overall-card.jpg",
   "wh": [
    1100,
    619
   ],
   "cap": ""
  },
  "vid": "https://drive.google.com/file/d/1nRK3UaZMoVlJN6M6D_NlDKwfxayckAUf/view?usp=sharing",
  "vidPrev": {
   "src": "img/vex-overall.jpg",
   "wh": [
    1600,
    900
   ],
   "cap": ""
  },
  "vidCap": "Watch the demo · 1 min",
  "vidName": "Video (sped-up demo): Vex demo.mp4",
  "top": [
   {
    "src": "img/vex-overall.jpg",
    "wh": [
     1600,
     900
    ],
    "cap": ""
   },
   {
    "src": "img/vex-side-base.jpg",
    "wh": [
     900,
     1600
    ],
    "cap": ""
   },
   {
    "src": "img/vex-side-base-2.jpg",
    "wh": [
     900,
     1600
    ],
    "cap": ""
   }
  ],
  "problem": "In factories and warehouses, robot arms have to pick up objects lying in different spots, carry them without tipping them, and sort them by type. Our robot does a small version of that job.",
  "solution": "We built an autonomous VEX IQ gantry. The arm sweeps until a distance sensor spots a cube, then the claw stops over it to read its colour and transport it to the matching bin. Once the work area is empty, it shuts itself down automatically.",
  "role": [
   "We were a team of four, two on the mechanical build and two on software. I wrote most of the software. Out of the program's 26 functions, I wrote 21 plus the main loop in C++, about 1,500 lines covering calibration, the sweep, the colour check, the grab check and every way the robot can stop. Then I ran about 100 test runs on the finished robot and fixed whatever each one exposed."
  ],
  "hl": [
   "3-axis gantry with 4 motors: arm rotation, chain-driven carriage, winch lift and claw",
   "I made the robot spot a cube when the distance reading suddenly drops 50 mm or more, and only if all 3 continuous readings agree with each other",
   "I chose hue ranges and a 5 reading vote over the sensor's built-in colour names, so the robot worked under blue light and the demo room's yellow light",
   "I check each grab by the claw angle: if it closes within 6° of fully shut, it caught nothing, so the robot rescans the area and tries to catch the object once more",
   "I read the arm angle from the Brain's gyro and re-zero it at a bumper after every cycle to avoid using the unreliable motor encoder",
   "One stop variable runs through every motor loop, so the Touch LED stops the robot at any moment (emergency stop) and a motor stuck for 12 s shuts it down"
  ],
  "chText": [
   "My first version sent the carriage to the cube by calculating the output of the distance sensor while controlling the position of the carriage with the motor encoder. However, the claw kept landing off centre because the distance readings were noisy and the encoder carried its own error. Both error sources stacked up and the claw randomly overshot or undershot. I spent too long tuning numbers before asking whether the method itself was broken. Inspired by one of my teammates, I made the carriage drive forward until the colour sensor in the claw sees the cube twice in a row, then move 35 mm further so the claw is centred above the cube. The distance sensor only finds the cube during the sweep. I have learned that direct measurement is preferred over indirect measurement, since each indirect step adds its own error, especially when error sources stack up."
  ],
  "chPics": [
   {
    "src": "img/vex-claw-closeup.jpg",
    "wh": [
     900,
     1600
    ],
    "cap": "Claw close-up: the winch pulley above and the widened claw that grips the cube."
   }
  ],
  "result": [
   "Early in testing, only about 1 run in 10 worked. On demo day the robot met all 8 requirements we set, plus the retry stretch goal. It sorted about 8 cubes in practice runs, then 3 for each of the two TAs in one go, at 30 to 60 s per cube. Then a TA moved a cube after the robot had found it. It rescanned and picked it up on the second try."
  ],
  "stats": [
   [
    "1",
    "/10",
    "early in testing",
    "1,10,10"
   ],
   [
    "8",
    "/8",
    "on demo day",
    "8,8,8"
   ]
  ],
  "resPics": [
   {
    "src": "img/vex-system-sketch.jpg",
    "wh": [
     1600,
     1000
    ],
    "cap": "System sketch: motors M1 to M4, the distance sensor, the colour sensor in the claw, the bumpers and the Touch LED."
   }
  ],
  "links": [
   [
    "Video",
    "Vex demo.mp4",
    "https://drive.google.com/file/d/1nRK3UaZMoVlJN6M6D_NlDKwfxayckAUf/view?usp=sharing"
   ]
  ]
 },
 {
  "n": "03",
  "t": "Mechatronic Component Design Portfolio",
  "key": "",
  "tags": [
   "CAD",
   "AutoCAD"
  ],
  "sum": "",
  "cover": {
   "src": "img/cad-01-card.jpg",
   "wh": [
    1100,
    689
   ],
   "cap": ""
  },
  "cad": true,
  "items": [
   [
    "Mechanical Gear One-Way System",
    "A precision-modeled Geneva drive assembly",
    [
     {
      "src": "img/cad-01.jpg",
      "wh": [
       2000,
       1252
      ],
      "cap": ""
     }
    ]
   ],
   [
    "Brass Pipe Cross Fitting",
    "Four-way pipe junction designed for fluid distribution systems",
    [
     {
      "src": "img/cad-02.jpg",
      "wh": [
       1645,
       1089
      ],
      "cap": ""
     }
    ]
   ],
   [
    "Carrying Handle with Mounting Block",
    "Ergonomic carrying handle for equipment transport and lifting.",
    [
     {
      "src": "img/cad-03.jpg",
      "wh": [
       1645,
       1299
      ],
      "cap": ""
     }
    ]
   ],
   [
    "Six-Spoke Pulley",
    "A six-spoke pulley used to transmit rotational motion via a belt or cable, with the spoked design reducing weight while maintaining the overall stiffness.",
    [
     {
      "src": "img/cad-04.jpg",
      "wh": [
       1223,
       1236
      ],
      "cap": ""
     }
    ]
   ],
   [
    "Pull-Up Bar",
    "Tubular steel pull-up bar designed for physical education and fitness applications with rounded grip.",
    [
     {
      "src": "img/cad-05.jpg",
      "wh": [
       1914,
       1078
      ],
      "cap": ""
     }
    ]
   ],
   [
    "AutoCAD Orthographic Projection Practice",
    "Goal: Reproduce the Top, Front, and Right side of a 3D object, with all views placed in proper orthographic position.",
    [
     {
      "src": "img/cad-07.jpg",
      "wh": [
       1043,
       754
      ],
      "cap": ""
     },
     {
      "src": "img/cad-06.jpg",
      "wh": [
       1316,
       1855
      ],
      "cap": ""
     }
    ]
   ],
   [
    "",
    "",
    [
     {
      "src": "img/cad-08.jpg",
      "wh": [
       1570,
       1115
      ],
      "cap": "Caliper drawing (MTE 100): top view, front view, and section A-A, fully dimensioned in mm."
     }
    ]
   ]
  ]
 }
];
