// Project descriptions: old portfolio, Devpost, and linked repositories.
export const projects = [
  {
    "slug": "parallax",
    "title": "Parallax",
    "category": "AI · JavaScript",
    "image": "/images/projects/parallax/workspace-preview.webp",
    "alt": "Parallax workspace with a shared game frame, voice controls and sample conversation",
    "summary": "A visual and voice copilot for games, code editors, and Windows apps, using the window you choose to share.",
    "paragraphs": [
      "A visual and voice copilot for games, code editors, and Windows apps, using the window you choose to share.",
      "Parallax pairs a shared-window preview with a conversation panel. Typed questions, push-to-talk, a wake word, and call mode provide different ways to ask for help. Each submitted visual question sends one captured JPEG to an Azure OpenAI vision deployment through a local Node.js server.",
      "The interface includes spoiler controls, optional Brave web research with numbered sources, and a pointing mode that marks an estimated control location inside the captured frame. Voice uses supported local speech recognition or optional Azure transcription, with replies spoken by an installed local voice.",
      "Credentials stay on the server. Window sharing and voice activity have explicit stop controls, and Windows settings tools require approval before opening. Parallax provides guidance; it does not move the mouse or automatically change system settings.",
      "The screenshots show a captured War Thunder frame and sample replies, plus the first-run tour. Offline regression tests use mocked services. Live Windows smoke testing is still pending; global shortcuts, an always-on-top game overlay, and proactive coaching remain prototype work."
    ],
    "repo": "https://github.com/AayanShaikh007/parallax",
    "profileOnly": false,
    "gallery": [
      {
        "src": "/images/projects/parallax/workspace-preview.webp",
        "alt": "Parallax workspace with session controls and a sample game conversation",
        "caption": "Workspace preview · captured game frame and sample replies"
      },
      {
        "src": "/images/projects/parallax/onboarding-preview.webp",
        "alt": "Parallax first-run tour introducing shared-window assistance",
        "caption": "First-run tour · example conversation"
      }
    ]
  },
  {
    "slug": "ieee-ai-project-assistant",
    "title": "IEEE AI Project Assistant",
    "category": "AI · Python · MCP",
    "image": "/images/projects/ieee-ai-project-assistant/overview.webp",
    "alt": "IEEE AI Project Assistant overview with Jira status evidence and source-linked report",
    "summary": "A Jira coordination tool for IEEE Guelph, combining project status reports with an AI agent that investigates questions using read-only tools.",
    "paragraphs": [
      "A Jira coordination tool for IEEE Guelph, combining project status reports with an AI agent that investigates questions using read-only tools.",
      "Select a workshop and reporting period to review status changes, overdue work, recorded blocker signals, and ownership gaps. Python calculates the dates and metrics before Azure OpenAI drafts a summary with links to Jira evidence. Reports can be downloaded for review.",
      "The Ask Agent page uses MCP tools to search issues, inspect comments and history, and follow dependencies. An allowlist restricts the investigation to read-only actions, with a budget of eight tool calls and a 180-second limit. Source-reference checks reject answers that cite evidence the agent did not retrieve.",
      "Built with Python, Starlette, MCP, the Jira REST API, Azure OpenAI, and a JavaScript interface. Credentials remain server-side, with optional password protection and signed sessions for team access.",
      "This is a working prototype reported as tested against the club’s Jira project. Automated tests use mocked HTTP and synthetic data. Citation checks validate source references, not every conclusion, so AI reports still need human review. Jira edits, message delivery, reusable Agent Skills, and completed n8n automation remain future work. The source repository is private."
    ],
    "repo": "https://github.com/AayanShaikh007",
    "profileOnly": true,
    "gallery": [
      {
        "src": "/images/projects/ieee-ai-project-assistant/overview.webp",
        "alt": "IEEE project overview showing report filters, status counts and evidence",
        "caption": "Project overview · source-linked Jira status report"
      },
      {
        "src": "/images/projects/ieee-ai-project-assistant/agent.webp",
        "alt": "IEEE assistant investigating FPGA task ownership with cited Jira evidence",
        "caption": "Ask Agent · read-only investigation and expandable sources"
      }
    ]
  },
  {
    "slug": "gryphplan",
    "title": "GryphPlan",
    "category": "Full-stack · TypeScript",
    "image": "/images/projects/gryphplan/landing.webp",
    "alt": "GryphPlan landing page introducing its campus-trip planner",
    "summary": "A Guelph course planner that turns course PDFs into ranked timetables and compares campus trips, commute time, and gaps.",
    "paragraphs": [
      "A Guelph course planner that turns course PDFs into ranked timetables and compares campus trips, commute time, and gaps.",
      "GryphPlan imports course PDFs using text extraction and browser-based OCR for scanned pages. An import review pairs the source PDF with editable meeting records before planning a timetable.",
      "A deterministic, date-aware search ranks schedule options around availability, locked sections, preferred start and end times, gaps, and campus days. Commute comparisons show travel time alongside skipped-session overlaps. Saved schedules support registration-code copying, calendar export, and workspace backups.",
      "The React and TypeScript dashboard uses Next.js. The sample demo runs locally in the browser with IndexedDB storage; account workspaces use Supabase Auth, Postgres, and private PDF storage. Revision checks detect conflicting saves.",
      "This is a planning tool: it does not register students or query live seat availability. OCR results, prerequisites, and exam dates need verification against university sources. The screenshots show the built-in engineering sample semester with historical seat counts and attendance assumptions. The source repository is currently private."
    ],
    "repo": "https://github.com/AayanShaikh007/gryphplan",
    "profileOnly": false,
    "gallery": [
      {
        "src": "/images/projects/gryphplan/landing.webp",
        "alt": "GryphPlan landing page with a commuter-focused introduction and illustrative timetable",
        "caption": "Landing page · illustrative attendance plan"
      },
      {
        "src": "/images/projects/gryphplan/planner.webp",
        "alt": "GryphPlan weekly timetable showing ranked schedule options and lab blocks",
        "caption": "Weekly timetable · built-in engineering sample semester"
      },
      {
        "src": "/images/projects/gryphplan/commute-comparison.webp",
        "alt": "GryphPlan comparing campus days, weekly commute time, gaps, and skipped-session overlaps",
        "caption": "Campus-trip comparison · built-in engineering sample semester"
      }
    ]
  },
  {
    "slug": "nanoquant",
    "title": "Signum",
    "category": "FPGA · Software",
    "image": "/images/projects/nanoquant/hardware-photo.webp",
    "alt": "Tang Nano 9K board in front of the Signum trading terminal",
    "summary": "A Tang Nano 9K FPGA trading engine, Python reference model, and React research terminal. All trading is simulated.",
    "paragraphs": [
      "A Tang Nano 9K FPGA trading engine, Python reference model, and React research terminal. All trading is simulated.",
      "I built Signum to connect FPGA coursework with a larger software system. A Verilog engine makes buy, sell, and hold decisions under order and position limits. Validated UART packets link it to Python, checking headers, CRC, sequence numbers, and agreement with the reference engine. Hardware LEDs indicate actions, kill state, and protocol errors.",
      "A Python/FastAPI backend streams telemetry over WebSockets to a React and TypeScript client built with Tailwind CSS and Recharts. The terminal includes interactive trade markers, a $10,000 paper portfolio with fees and realized/unrealized P&L, historical replay, and engineering diagnostics. Generated prices, historical datasets, and Alpaca IEX stock data are selected independently from Python or physical FPGA execution.",
      "The October 31 physical acceptance record reports 65 of 65 FPGA quote responses matching Python, with 66 validated UART replies including configuration and zero recorded communication or reference errors. For this SMA16 generated-price run, mean host round-trip time was 4.2875 ms, with a 4.1977–5.1801 ms range. These measurements include USB/UART and host overhead; isolated FPGA computation latency remains unmeasured.",
      "The one-cycle architecture at 27 MHz implies approximately 37 ns per engine stage. That is an architectural estimate, not a physical timing measurement or a demonstrated speedup over Python. All funds remain simulated: the local app supports a local paper ledger or explicitly selected Alpaca PAPER orders. No profitable strategy has been demonstrated.",
      "The public browser demo runs independently from the physical FPGA. The local workstation also supports configurable FPGA rules, saved strategy snapshots, separate-period backtests, and Azure-assisted research using retrieved scholarly metadata. AI suggestions require review and testing. The earlier client captures below use generated demo prices; their paper P&L is not a performance claim."
    ],
    "gallery": [
      {
        "src": "/images/projects/nanoquant/hardware-photo.webp",
        "alt": "Tang Nano 9K board in front of the Signum trading terminal",
        "caption": "Physical setup · owner-supplied photograph"
      },
      {
        "src": "/images/projects/nanoquant/readme-overview.webp",
        "alt": "Signum README overview presenting the physical Tang Nano 9K and earlier dashboard",
        "caption": "README overview · original hardware photo and earlier dashboard"
      },
      {
        "src": "/images/projects/nanoquant/client-overview.webp",
        "alt": "Signum React terminal displaying generated prices and Python buy/sell decisions",
        "caption": "Web client · generated demo prices, Python engine"
      },
      {
        "src": "/images/projects/nanoquant/client-diagnostics.webp",
        "alt": "Signum trade inspector, simulated paper portfolio and engineering monitor",
        "caption": "Paper accounting and diagnostics · generated-data simulation"
      },
      {
        "src": "/images/projects/nanoquant/hardware-demo.gif",
        "poster": "/images/projects/nanoquant/hardware-demo-poster.webp",
        "alt": "Short clip of the Tang Nano 9K board with active indicator LEDs",
        "caption": "Physical board demo · 4.8-second GIF, looping"
      }
    ],
    "repo": "https://github.com/AayanShaikh007/Signum",
    "source": "https://github.com/AayanShaikh007/Signum/blob/main/docs/validation.md",
    "profileOnly": false
  },
  {
    "slug": "triptally",
    "title": "TripTally",
    "category": "Android · Java",
    "image": "/images/projects/triptally/comparison.webp",
    "alt": "TripTally Android app comparing fuel costs for two vehicles using demonstration data",
    "summary": "An Android app that turns shared Google Maps directions into fuel-cost estimates for your saved cars, with a categorized drive log.",
    "paragraphs": [
      "An Android app that turns shared Google Maps directions into fuel-cost estimates for your saved cars, with a categorized drive log.",
      "I built TripTally around a simple question: when Maps shows a distance, what does that mean in gas money? Share driving directions from Google Maps, compare the estimated fuel bill for two saved vehicles, and log the drive by car and category.",
      "A Java Android activity handles shared routes, permissions, and network lookups. An HTML, CSS, and JavaScript interface runs in WebView, connected through a native JavaScript bridge. An offline EPA vehicle catalog and custom consumption entries support vehicle setup; fuel prices can come from regional averages or a manually entered pump price.",
      "Round-trip mode and an adjustable budget margin help compare costs before a drive. Vehicle profiles, preferences, and logged trips stay in local WebView storage. Lifetime totals and filters organize the saved estimates by vehicle, date, and category, with CAD and USD totals kept separate.",
      "This is a prototype: routed distances may differ from the route selected in Google Maps, and regional fuel averages are not live station prices. Drives are logged manually; there is no account system or cloud sync. The screenshots were captured on an Android emulator with demonstration trip and price data."
    ],
    "repo": "https://github.com/AayanShaikh007",
    "profileOnly": true,
    "gallery": [
      {
        "src": "/images/projects/triptally/comparison.webp",
        "alt": "Fuel-cost comparison for a demonstration Waterloo to Toronto drive",
        "caption": "Drive estimate · emulator, demonstration data"
      },
      {
        "src": "/images/projects/triptally/lifetime.webp",
        "alt": "TripTally lifetime totals and saved vehicle history",
        "caption": "Lifetime totals"
      },
      {
        "src": "/images/projects/triptally/history.webp",
        "alt": "Expanded example drive showing category and saved fuel estimate",
        "caption": "Drive history · demonstration data"
      },
      {
        "src": "/images/projects/triptally/garage.webp",
        "alt": "Saved vehicle and manual fuel-price settings",
        "caption": "Garage and vehicle settings"
      },
      {
        "src": "/images/projects/triptally/settings.webp",
        "alt": "TripTally currency, round-trip and budget-margin settings",
        "caption": "Trip preferences"
      },
      {
        "src": "/images/projects/triptally/onboarding.webp",
        "alt": "TripTally introduction explaining route sharing and fuel estimates",
        "caption": "Getting started"
      }
    ]
  },
  {
    "slug": "karen",
    "title": "K.A.R.E.N",
    "category": "FPGA · AI",
    "summary": "An FPGA assistant with voice interaction, Breakout, and a screensaver.",
    "paragraphs": [
      "An FPGA assistant with voice interaction, Breakout, and a screensaver.",
      "Built as a team at uOttaHack 8. A Python controller links speech and keyboard input with Gemini, voice output, and commands for the FPGA.",
      "SystemVerilog handles display timing, graphics, and mode changes. The project explores the boundary between flexible AI responses and deterministic hardware."
    ],
    "repo": "https://github.com/YimingH34/uottahack-8-karen",
    "source": "https://devpost.com/software/karen-5g01yk",
    "profileOnly": false,
    "image": "/images/projects/karen/waveform.png",
    "alt": "K.A.R.E.N voice waveform running on the demonstration monitor",
    "gallery": [
      {
        "src": "/images/projects/karen/waveform.png",
        "alt": "K.A.R.E.N voice waveform running on the demonstration monitor"
      },
      {
        "src": "/images/projects/karen/breakout.png",
        "alt": "K.A.R.E.N Breakout game displayed on the demonstration monitor"
      },
      {
        "src": "/images/projects/karen/screensaver.png",
        "alt": "K.A.R.E.N ROSS screensaver on the demonstration monitor"
      }
    ]
  },
  {
    "slug": "campus-event-booking",
    "title": "Campus Event Booking",
    "category": "Java · JavaFX",
    "summary": "A collaborative ENGG1420 project for campus users, events, and bookings.",
    "paragraphs": [
      "A collaborative ENGG1420 project for campus users, events, and bookings.",
      "A Java application with a JavaFX interface for creating users, managing workshops, seminars and concerts, and handling registrations.",
      "Bookings support cancellation and a queue-based waitlist, with automatic promotion when a place opens. The repository includes Maven setup and JUnit tests."
    ],
    "repo": "https://github.com/AayanShaikh007/1420_final",
    "source": "https://github.com/AayanShaikh007/1420_final",
    "profileOnly": false,
    "image": "/images/projects/campus-event-booking/bookings.png",
    "alt": "Campus Event Booking — JavaFX booking management interface",
    "gallery": [
      {
        "src": "/images/projects/campus-event-booking/bookings.png",
        "alt": "Campus Event Booking — JavaFX booking management interface"
      },
      {
        "src": "/images/projects/campus-event-booking/events.png",
        "alt": "Campus Event Booking — event creation and management interface"
      },
      {
        "src": "/images/projects/campus-event-booking/waitlist.png",
        "alt": "Campus Event Booking — waitlist management interface"
      },
      {
        "src": "/images/projects/campus-event-booking/users.png",
        "alt": "Campus Event Booking — user management interface"
      }
    ]
  },
  {
    "slug": "alertcore",
    "title": "AlertCore",
    "category": "IoT",
    "image": "/images/projects/alertcore/device-lineup.webp",
    "alt": "AlertCore device lineup with custom black and white enclosures",
    "summary": "A series of four industrial monitoring devices, each featuring different technologies across sensing, computer vision, and connectivity.",
    "paragraphs": [
      "AlertCore is a series of four industrial monitoring devices. Each device features different technologies, exploring distinct combinations of sensing, computer vision, embedded electronics, and connectivity to monitor equipment and workspace conditions.",
      "As Hardware Engineering Lead, I designed and iterated custom enclosures and mechanical components in Fusion 360, developed prototypes through FDM 3D printing, and integrated LiDAR, camera, cellular, and embedded electronics across the series.",
      "I selected PETG-CF for prototype strength and durability, upgraded printer hardware with a hardened extruder and nozzle to support the abrasive composite filament, and refined the designs through assembly and fit/function testing."
    ],
    "gallery": [
      {
        "src": "/images/projects/alertcore/device-lineup.webp",
        "alt": "Three AlertCore devices shown together in black and white custom enclosures",
        "caption": "Three devices from the four-device AlertCore series"
      },
      {
        "src": "/images/projects/alertcore/device-detail.webp",
        "alt": "Black AlertCore enclosure with camera, buttons, and status indicator"
      },
      {
        "src": "/images/projects/alertcore/2.jpg",
        "alt": "AlertCore enclosure during prototyping and assembly"
      },
      {
        "src": "/images/projects/alertcore/1.jpg",
        "alt": "Original AlertCore prototype lineup on the workbench"
      }
    ],
    "repo": "https://github.com/AayanShaikh007",
    "profileOnly": true
  },
  {
    "slug": "h2-at-home",
    "title": "H₂@Home",
    "category": "Embedded",
    "image": "/images/projects/h2-at-home/3.jpg",
    "alt": "H₂@Home — project detail 3",
    "summary": "Automation and monitoring software for a decentralized hydrogen generation system. Guelph Engineering Competition 2025 - Gold (1st Place).",
    "paragraphs": [
      "Automation and monitoring software for a decentralized hydrogen generation system. Guelph Engineering Competition 2025 - Gold (1st Place).",
      "Built a real-time analytics and control dashboard in React + JavaScript with Firebase over WiFi: live data visualization, component state mapping .",
      "Programmed ESP32 in C++ for GPIO/ADC integration with relays, gas sensors, and safety-trigger logic across 5+ hardware components.",
      "Stack: C++, JavaScript, React, Firebase, ESP32, IoT. (Nov. 2025)"
    ],
    "gallery": [
      {
        "src": "/images/projects/h2-at-home/3.jpg",
        "alt": "H₂@Home — project detail 3"
      },
      {
        "src": "/images/projects/h2-at-home/1.jpg",
        "alt": "H₂@Home — project overview 1"
      },
      {
        "src": "/images/projects/h2-at-home/2.jpg",
        "alt": "H₂@Home — project detail 2"
      }
    ],
    "repo": "https://github.com/AayanShaikh007/h2atHome",
    "profileOnly": false
  },
  {
    "slug": "x70-hotas",
    "title": "X-70 HOTAS",
    "category": "CAD",
    "image": "/images/projects/x70-hotas/1.png",
    "alt": "X-70 HOTAS — project overview 1",
    "summary": "A throttle and joystick HOTAS system designed from the ground up. Modelled after the X-56 HOTAS by Logitech.",
    "paragraphs": [
      "A throttle and joystick HOTAS system designed from the ground up. Modelled after the X-56 HOTAS by Logitech.",
      "The X-70 HOTAS is a flight control system designed for use in flight sims and space sims. HOTAS stands for Hands on Throttle and Stick, and they are used to control planes in flight simulators just like how Airbus pilots and fighter pilots use a joystick to control the plane's movements. I designed both the throttle and the joystick in this project, down to the very mechanism that their motion relies on. The X-70 is highly customizable and has a bunch of useful features that increase realism, including landing gear and flap change levers, various customizable switches, and a touchscreen display that can be customized to activate more features and display data.",
      "I was motivated to make this project mainly by my own interest in flight sims but also due to the fact that there arent many HOTAS systems on the market right now that have a comparable amount of features for a reasonable price. For instance, the Turtle Beach VelocityOne flightdeck goes for around $500 CAD, which isnt very affordable. There is a lack of a affordable mid series detached HOTAS system that is still capable and reliable.",
      "I journalled this project extensively on Github, just look for the file named JOURNAL.md and click them to see the entire engineering and build process"
    ],
    "gallery": [
      {
        "src": "/images/projects/x70-hotas/1.png",
        "alt": "X-70 HOTAS — project overview 1"
      },
      {
        "src": "/images/projects/x70-hotas/2.png",
        "alt": "X-70 HOTAS — project detail 2"
      },
      {
        "src": "/images/projects/x70-hotas/3.png",
        "alt": "X-70 HOTAS — design documentation 3"
      },
      {
        "src": "/images/projects/x70-hotas/4.png",
        "alt": "X-70 HOTAS — design documentation 4"
      },
      {
        "src": "/images/projects/x70-hotas/5.png",
        "alt": "X-70 HOTAS — design documentation 5"
      },
      {
        "src": "/images/projects/x70-hotas/6.png",
        "alt": "X-70 HOTAS — design documentation 6"
      },
      {
        "src": "/images/projects/x70-hotas/7.png",
        "alt": "X-70 HOTAS — project detail 7"
      }
    ],
    "repo": "https://github.com/AayanShaikh007/X-70-HOTAS",
    "profileOnly": false
  },
  {
    "slug": "kb01",
    "title": "KB-01",
    "category": "Hardware",
    "image": "/images/projects/kb01/studio-cover.png",
    "alt": "KB-01 keyboard photographed on a charcoal surface; AI-staged background",
    "summary": "KB-01 is a custom mechanical keyboard I designed from scratch, with hot-swappable switches, an OLED display, and a rotary knob in a 3D-printed enclosure. The idea started after I damaged the circuit board of my Corsair K65 while trying to replace a faulty switch. I wanted a keyboard that was easier to repair and could include the features I actually wanted. The finished build combines a custom PCB and enclosure with illustrated keycaps, leaving the controller and display visible on the left side.",
    "paragraphs": [
      "KB-01 is a custom mechanical keyboard I designed from scratch, with hot-swappable switches, an OLED display, and a rotary knob in a 3D-printed enclosure. The idea started after I damaged the circuit board of my Corsair K65 while trying to replace a faulty switch. I wanted a keyboard that was easier to repair and could include the features I actually wanted. The finished build combines a custom PCB and enclosure with illustrated keycaps, leaving the controller and display visible on the left side.",
      "Hot-swappable sockets let me replace switches without soldering directly to the board. I documented the design and build process in the project repository, including the decisions and iterations behind the keyboard."
    ],
    "gallery": [
      {
        "src": "/images/projects/kb01/studio-cover.png",
        "alt": "KB-01 keyboard photographed on a charcoal surface; AI-staged background"
      },
      {
        "src": "/images/projects/kb01/1.png",
        "alt": "KB-01 — design documentation 1"
      },
      {
        "src": "/images/projects/kb01/2.jpg",
        "alt": "KB-01 — assembled keyboard 2"
      },
      {
        "src": "/images/projects/kb01/3.png",
        "alt": "KB-01 — design documentation 3"
      },
      {
        "src": "/images/projects/kb01/4.png",
        "alt": "KB-01 — design documentation 4"
      }
    ],
    "repo": "https://github.com/AayanShaikh007/KB-01",
    "profileOnly": false
  },
  {
    "slug": "delivery-drone",
    "title": "Delivery Drone",
    "category": "Robotics",
    "image": "/images/projects/delivery-drone/1.png",
    "alt": "Delivery Drone — project image 1",
    "summary": "A polished multipurpose drone designed to carry various payloads including thermal or regular cameras with gimbal. The goal is to create a drone that is both capable and purpose-flexible, as most commercial drones like DJI models are limited to single-purpose tasks.",
    "paragraphs": [
      "A polished multipurpose drone designed to carry various payloads including thermal or regular cameras with gimbal. The goal is to create a drone that is both capable and purpose-flexible, as most commercial drones like DJI models are limited to single-purpose tasks.",
      "My interest in drones sparked in Grade 4 when I saw a DJI Phantom used for photography at a welcoming parade in Toronto. I've been intrigued by drones and their applications ever since. However, I find it frustrating that companies commercialize drones for single purposes. There are merits to creating drones that can handle multiple tasks such as FPV flying combined with casual photography to reduce consumer waste.",
      "Due to increasing traffic congestion in cities, I aim to prototype a delivery drone that could eventually be scaled for autonomous delivery of everyday essentials. The drone will be medium to large sized (250-400mm or 400+mm), featuring CAN bus-capable flight controllers like the Pixhawk 6C Mini, GNSS systems, and a 3D-printed PETG frame.",
      "Key features include: return-to-home, obstacle avoidance, autonomous flight-and-follow, autonomous address-based package delivery, and a DJI Dock-like auto-landing system. This project heavily leverages CAD design and 3D printing to create functional components with solid attachment points for payloads, including string-based attachment and package release mechanisms.",
      "This is an excellent learning opportunity to develop skills in CAD analysis, functional 3D printing, embedded systems, and autonomous flight algorithms. Check the JOURNAL.md file on GitHub to follow the entire engineering and build process."
    ],
    "gallery": [
      {
        "src": "/images/projects/delivery-drone/1.png",
        "alt": "Delivery Drone — project image 1"
      },
      {
        "src": "/images/projects/delivery-drone/2.png",
        "alt": "Delivery Drone — project image 2"
      },
      {
        "src": "/images/projects/delivery-drone/3.png",
        "alt": "Delivery Drone — project image 3"
      },
      {
        "src": "/images/projects/delivery-drone/4.png",
        "alt": "Delivery Drone — project image 4"
      },
      {
        "src": "/images/projects/delivery-drone/5.png",
        "alt": "Delivery Drone — project image 5"
      }
    ],
    "repo": "https://github.com/AayanShaikh007/drone",
    "profileOnly": false
  },
  {
    "slug": "ieee-led-heart",
    "title": "IEEE LED Heart",
    "category": "PCB design",
    "image": "/images/projects/ieee-led-heart/1.png",
    "alt": "IEEE LED Heart — project overview 1",
    "summary": "A custom heart-shaped LED PCB designed in KiCad for IEEE. This project focuses on a clean schematic, sensible footprints, and an aesthetic heart-shaped board outline with LED lighting patterns.",
    "paragraphs": [
      "A custom heart-shaped LED PCB designed in KiCad for IEEE. This project focuses on a clean schematic, sensible footprints, and an aesthetic heart-shaped board outline with LED lighting patterns.",
      "The repository provides the full KiCad project files: schematic (`.kicad_sch`), PCB layout (`.kicad_pcb`), and project metadata. It serves as a learning and showcase build for PCB design workflows, from schematic capture to layout and manufacturing preparation.",
      "Explore the KiCad files to see net organization, LED placement strategies, and board constraints. The commit history documents incremental design changes and iteration."
    ],
    "gallery": [
      {
        "src": "/images/projects/ieee-led-heart/1.png",
        "alt": "IEEE LED Heart — project overview 1"
      },
      {
        "src": "/images/projects/ieee-led-heart/2.png",
        "alt": "IEEE LED Heart — design documentation 2"
      },
      {
        "src": "/images/projects/ieee-led-heart/3.png",
        "alt": "IEEE LED Heart — design documentation 3"
      },
      {
        "src": "/images/projects/ieee-led-heart/4.png",
        "alt": "IEEE LED Heart — design documentation 4"
      }
    ],
    "repo": "https://github.com/AayanShaikh007/IEEE-LED-Heart-PCB",
    "profileOnly": false
  },
  {
    "slug": "nano-lora",
    "title": "Nano LoRa",
    "category": "PCB · Embedded",
    "image": "/images/projects/nano-lora/board-render.webp",
    "alt": "Nano LoRa PCB design rendered in 3D with pin headers and component footprints",
    "summary": "A custom RP2350B development board designed around LoRa communication and battery support.",
    "paragraphs": [
      "A custom RP2350B development board designed around LoRa communication and battery support.",
      "The idea came from building my Pico-powered keyboard and wanting an affordable microcontroller board with wireless communication and battery support. Nano LoRa brings those features into a custom PCB with GPIO exposed through pin headers.",
      "The repository contains the KiCad design and manufacturing Gerbers. The images show a 3D PCB render and board layout; board bring-up, firmware examples, and radio-range validation are not yet documented."
    ],
    "gallery": [
      {
        "src": "/images/projects/nano-lora/board-render.webp",
        "alt": "Nano LoRa PCB design rendered in 3D with pin headers and component footprints"
      },
      {
        "src": "/images/projects/nano-lora/pcb-layout.webp",
        "alt": "Nano LoRa PCB layout showing tracks, component footprints and header connections"
      }
    ],
    "repo": "https://github.com/AayanShaikh007/Nano_LoRa",
    "profileOnly": false
  },
  {
    "slug": "splitboard",
    "title": "Splitboard",
    "category": "Hardware",
    "image": "/images/projects/splitboard/1.png",
    "alt": "Splitboard — project image 1",
    "summary": "A DIY split keyboard modelled after the Ergodox with wireless Bluetooth connectivity and on-board battery charging/management.",
    "paragraphs": [
      "A DIY split keyboard modelled after the Ergodox with wireless Bluetooth connectivity and on-board battery charging/management.",
      "Designed for ergonomics and portability: two independent halves that can be arranged freely. Incorporates RGB lighting and Kailh hotswap sockets, with a refined case (low-profile walls ~3mm) and a voronoi pattern underside.",
      "See the repo for CAD, PCB, firmware, and a detailed BOM along with design notes in the journal."
    ],
    "gallery": [
      {
        "src": "/images/projects/splitboard/1.png",
        "alt": "Splitboard — project image 1"
      },
      {
        "src": "/images/projects/splitboard/2.png",
        "alt": "Splitboard — project image 2"
      },
      {
        "src": "/images/projects/splitboard/3.png",
        "alt": "Splitboard — project image 3"
      },
      {
        "src": "/images/projects/splitboard/4.png",
        "alt": "Splitboard — project image 4"
      }
    ],
    "repo": "https://github.com/AayanShaikh007/splitboard",
    "profileOnly": false
  },
  {
    "slug": "underwriting-dashboard",
    "title": "Underwriting Dashboard",
    "category": "Software",
    "image": "/images/projects/underwriting-dashboard/1.png",
    "alt": "Underwriting Dashboard — project image 1",
    "summary": "A hackathon project (Hack the North 2025) re-imagining the RiskOps landing page for insurance underwriters. The Smart Underwriting Dashboard uses AI to score submissions against a carrier's appetite, surfaces high-value risks first, and provides adjustable parameters and portfolio analytics.",
    "paragraphs": [
      "A hackathon project (Hack the North 2025) re-imagining the RiskOps landing page for insurance underwriters. The Smart Underwriting Dashboard uses AI to score submissions against a carrier's appetite, surfaces high-value risks first, and provides adjustable parameters and portfolio analytics.",
      "How it’s used: AI reviews each insurance submission to determine fit within appetite and assesses risk, delivering a 0-100 score to accelerate underwriter workflow. The dashboard includes tuning pages for appetite parameters and an adaptive portfolio view showing performance metrics (policies, payouts, customers, etc.)."
    ],
    "gallery": [
      {
        "src": "/images/projects/underwriting-dashboard/1.png",
        "alt": "Underwriting Dashboard — project image 1"
      },
      {
        "src": "/images/projects/underwriting-dashboard/2.png",
        "alt": "Underwriting Dashboard — project image 2"
      },
      {
        "src": "/images/projects/underwriting-dashboard/3.png",
        "alt": "Underwriting Dashboard — project image 3"
      },
      {
        "src": "/images/projects/underwriting-dashboard/4.png",
        "alt": "Underwriting Dashboard — project image 4"
      },
      {
        "src": "/images/projects/underwriting-dashboard/5.png",
        "alt": "Underwriting Dashboard — project image 5"
      },
      {
        "src": "/images/projects/underwriting-dashboard/6.png",
        "alt": "Underwriting Dashboard — project image 6"
      }
    ],
    "repo": "https://github.com/AayanShaikh007/htnfederato",
    "profileOnly": false
  },
  {
    "slug": "sweatpad",
    "title": "Sweatpad",
    "category": "Hardware",
    "image": "/images/projects/sweatpad/1.png",
    "alt": "Sweatpad — project image 1",
    "summary": "A compact 16-key gaming hackpad focused on ergonomics, with RGB lighting and an OLED display. Built around SEEEDUINO XIAO RP2040, MX-style switches, 1N4148 diodes, SK6812 MINI-E LEDs, and DSA keycaps.",
    "paragraphs": [
      "A compact 16-key gaming hackpad focused on ergonomics, with RGB lighting and an OLED display. Built around SEEEDUINO XIAO RP2040, MX-style switches, 1N4148 diodes, SK6812 MINI-E LEDs, and DSA keycaps.",
      "The repo includes CAD, PCB, firmware, and a BOM, plus notes on design constraints (e.g., 100x100 mm PCB restriction) and case adjustments."
    ],
    "gallery": [
      {
        "src": "/images/projects/sweatpad/1.png",
        "alt": "Sweatpad — project image 1"
      },
      {
        "src": "/images/projects/sweatpad/2.png",
        "alt": "Sweatpad — project image 2"
      },
      {
        "src": "/images/projects/sweatpad/3.png",
        "alt": "Sweatpad — project image 3"
      },
      {
        "src": "/images/projects/sweatpad/4.png",
        "alt": "Sweatpad — project image 4"
      }
    ],
    "repo": "https://github.com/AayanShaikh007/sweatpad",
    "profileOnly": false
  },
  {
    "slug": "mini-waymo",
    "title": "Mini Waymo",
    "category": "Robotics",
    "image": "/images/projects/mini-waymo/1.png",
    "alt": "Mini Waymo — project image 1",
    "summary": "A miniature autonomous-style vehicle with ultrasonic object avoidance. Powertrain uses dual N20 DC motors driven by an Adafruit DRV8833; chassis composed of breadboards, zip ties, and cardboard. Attempted Pi Zero-based computer vision; partial success with obstacle response and movement.",
    "paragraphs": [
      "A miniature autonomous-style vehicle with ultrasonic object avoidance. Powertrain uses dual N20 DC motors driven by an Adafruit DRV8833; chassis composed of breadboards, zip ties, and cardboard. Attempted Pi Zero-based computer vision; partial success with obstacle response and movement.",
      "See README for build notes, schematic references, and a demo link showing the vehicle responding to obstructions."
    ],
    "gallery": [
      {
        "src": "/images/projects/mini-waymo/1.png",
        "alt": "Mini Waymo — project image 1"
      }
    ],
    "repo": "https://github.com/AayanShaikh007/mini-waymo",
    "profileOnly": false
  },
  {
    "slug": "head-tracking-mouse",
    "title": "Head Tracking Mouse",
    "category": "Computer vision",
    "image": "/images/projects/head-tracking-mouse/1.jpg",
    "alt": "Head Tracking Mouse — project image 1",
    "summary": "Hands-free cursor control using computer vision to track head movements and detect mouth openings via a webcam. Translates facial landmarks into mouse movements and clicks using OpenCV, MediaPipe, PyAutoGUI, and Keyboard.",
    "paragraphs": [
      "Hands-free cursor control using computer vision to track head movements and detect mouth openings via a webcam. Translates facial landmarks into mouse movements and clicks using OpenCV, MediaPipe, PyAutoGUI, and Keyboard.",
      "See the release and README for setup instructions and usage details."
    ],
    "gallery": [
      {
        "src": "/images/projects/head-tracking-mouse/1.jpg",
        "alt": "Head Tracking Mouse — project image 1"
      }
    ],
    "repo": "https://github.com/AayanShaikh007/Visioneersubmission",
    "profileOnly": false
  },
  {
    "slug": "voronoi-mouse",
    "title": "Voronoi Mouse",
    "category": "CAD",
    "image": "/images/projects/voronoi-mouse/1.png",
    "alt": "Voronoi Mouse — project image 1",
    "summary": "A custom 3D-modelled mouse with a breathable voronoi design for comfort during long use. The build journal documents iterative design steps from base outline and low-poly form to button mechanism and final ergonomic tweaks.",
    "paragraphs": [
      "A custom 3D-modelled mouse with a breathable voronoi design for comfort during long use. The build journal documents iterative design steps from base outline and low-poly form to button mechanism and final ergonomic tweaks."
    ],
    "gallery": [
      {
        "src": "/images/projects/voronoi-mouse/1.png",
        "alt": "Voronoi Mouse — project image 1"
      },
      {
        "src": "/images/projects/voronoi-mouse/2.png",
        "alt": "Voronoi Mouse — project image 2"
      },
      {
        "src": "/images/projects/voronoi-mouse/3.png",
        "alt": "Voronoi Mouse — project image 3"
      }
    ],
    "repo": "https://github.com/AayanShaikh007/mouse",
    "profileOnly": false
  },
  {
    "slug": "group",
    "title": "Group",
    "category": "Software",
    "image": "/images/projects/group/1.png",
    "alt": "Group — design documentation 1",
    "summary": "An Expo-based mobile app that uses technology to bring people together by making gatherings less stressful to manage. Built with TypeScript, file-based routing, and modern Expo tooling.",
    "paragraphs": [
      "An Expo-based mobile app that uses technology to bring people together by making gatherings less stressful to manage. Built with TypeScript, file-based routing, and modern Expo tooling."
    ],
    "gallery": [
      {
        "src": "/images/projects/group/1.png",
        "alt": "Group — design documentation 1"
      },
      {
        "src": "/images/projects/group/2.png",
        "alt": "Group — design documentation 2"
      },
      {
        "src": "/images/projects/group/3.png",
        "alt": "Group — design documentation 3"
      }
    ],
    "repo": "https://github.com/AayanShaikh007/Group",
    "profileOnly": false
  },
  {
    "slug": "mosaic-generator",
    "title": "Mosaic Generator",
    "category": "Grade 12 · Python",
    "image": "/images/projects/mosaic-generator/output-1.png",
    "alt": "Mosaic Generator — first photo mosaic output",
    "summary": "A Grade 12 Python project that turns a picture into a mosaic made from smaller photographs.",
    "paragraphs": [
      "A Grade 12 Python project that turns a picture into a mosaic made from smaller photographs.",
      "The generator divides a target image into cells and matches each cell with a source photo based on its average colour. The assembled tiles recreate the larger image.",
      "The desktop app includes sample targets and source collections, supports selecting another image from disk, and saves the finished mosaic as a JPEG. It can also run without the GUI."
    ],
    "gallery": [
      {
        "src": "/images/projects/mosaic-generator/output-1.png",
        "alt": "Mosaic Generator — first photo mosaic output"
      },
      {
        "src": "/images/projects/mosaic-generator/input-1.png",
        "alt": "Mosaic Generator — original image for the first mosaic"
      },
      {
        "src": "/images/projects/mosaic-generator/input-2.png",
        "alt": "Mosaic Generator — original image for the second mosaic"
      },
      {
        "src": "/images/projects/mosaic-generator/output-2.png",
        "alt": "Mosaic Generator — second photo mosaic output"
      }
    ],
    "repo": "https://github.com/AayanShaikh007/Mosaic-Generator",
    "profileOnly": false
  }
];
