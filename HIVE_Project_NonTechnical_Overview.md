H.I.V.E. — Portable Cybersecurity Education Kit   |   Non-Technical Project Overview 

## **H.I.V.E.** 

## Portable Cybersecurity Education Kit 

Non-Technical Project Overview For Judges & Stakeholders 

## _**"A complete cybersecurity classroom that fits in a carry-on bag."**_ 

## **At a Glance** 

**==> picture [469 x 54] intentionally omitted <==**

**----- Start of picture text -----**<br>
4 3 + 6<br>Products Built Network Nodes Textbook Pages Lab Exercises<br>**----- End of picture text -----**<br>


## **1. The Problem We Solved** 

Cybersecurity education for students aged 13–16 has a critical gap: books and videos can explain concepts, but they cannot make you feel what a real attack looks like. Schools lack the equipment, budget, and expertise to run live attack simulations. Students graduate without ever having seen a real intrusion. 

## **The Core Problem in Simple Terms** 

- → Traditional classrooms: students read about hacking, but they never see or do it. 

- → Real enterprise tools: too expensive, too complex, require an internet connection. 

- → Simulation software: feels fake, teaches clicks, not concepts. 

- → Result: students enter the cybersecurity workforce unprepared for real scenarios. 

H.I.V.E. (the name stands for the project) answers this with a portable, self-contained kit that creates a real mini-network inside a single acrylic box no internet required, no expert setup, and full observability of every attack as it happens. 

Confidential — For Judging Panel Use    Page 1 

H.I.V.E. — Portable Cybersecurity Education Kit   |   Non-Technical Project Overview 

## **2. What was built for four products** 

H.I.V.E. is not a single product. It is a complete ecosystem of four interconnected products, each designed to serve a specific role in the learning experience. 

## **PRODUCT 01   HARDWARE** 

## **The HIVE Kit Portable Hardware Box** 

The kit is a custom-built, clear acrylic enclosure that holds an entire mini computer network. A student can carry it like a briefcase, plug it into a power outlet, and immediately begin running live cybersecurity experiments. 

## **What is inside the box?** 

## **Why does each part matter?** 

- 2 Raspberry Pi 4 computers (credit-card sized) • Pi #1 runs Kali Linux: the "attacker" computer 

- 1 TP-Link managed network switch • Pi #2 runs the "victim" server (the honeypot) 

- 1 WIMAXIT touchscreen monitor • The switch routes traffic between them safely • RGB LED strip (shows system status) • The screen shows the live dashboard in real • All cables housed neatly inside the acrylic case time 

   - LEDs change color to signal attack states visually 

## **What students experience with the Hardware** 

"I am looking at a real network, not a drawing in a textbook." Students physically see two computers attacking and defending each other. The LEDs turning red during an attack creates a visceral, memorable moment. The box is portable teachers can bring it to any classroom or workshop. 

## **PRODUCT 02   SOFTWARE** 

## **HIVE SIEM Solution Live Threat Dashboard** 

SIEM stands for Security Information and Event Management. A SIEM is the "mission control" screen used in real companies to monitor for attacks. The HIVE version is a custom-built dashboard that streams every attack event in real time directly onto the WIMAXIT touchscreen mounted on the kit. 

## **What the dashboard shows (in plain language)** 

- TOTAL ATTACKS: a live counter of how many attacks have been attempted 

- CRITICAL EVENTS: how many attacks were classified as high-severity 

- UNIQUE ATTACKERS: how many different IP addresses have been seen 

- ACTIVE PROTOCOLS: which communication channels are being attacked (SSH, SMB, HTTP...) 

- ATTACK TIMELINE: a bar chart updating every second showing when attacks cluster 

Confidential — For Judging Panel Use    Page 2 

H.I.V.E. — Portable Cybersecurity Education Kit   |   Non-Technical Project Overview 

- THREAT SEVERITY: a donut chart splitting attacks into Low / Medium / High risk 

- LIVE EVENT LOG: a scrolling table of every individual attack, timestamped 

- PAYLOAD INSPECTOR: click any log entry to see the raw computer data of that attack 

The dashboard was built from scratch using React and TypeScript two professional-grade programming technologies used at companies like Meta, Airbnb, and Netflix. It connects to the honeypot server via WebSocket, which is the same technology that powers live chat and stock tickers on the web. 

## **Technical features** 

- Real-time WebSocket data stream 

- Protocol filter chips (SSH, SMB, FTP, etc.) 

- Pause / Resume / Speed controls 

- Animated bar chart (attack timeline) 

- SVG donut chart (severity breakdown) 

- JSON syntax-highlighted payload viewer 

## **What this teaches students** 

   - How attackers are tracked in real organizations • What protocols mean (SSH = remote login, etc.) 

   - How to read a log entry and extract meaning 

   - Why severity classification matters 

   - How data flows from an attack to a screen 

- KPI cards with live counters • What a "JSON payload" looks like in practice • How security analysts triage threats 

## **PRODUCTS 03 & 04 EDUCATIONAL MATERIALS** 

## **Zero to Secure + Labs Workbook Two Companion Books** 

Two books were written specifically for this project. They are curriculum-aligned, meaning every chapter corresponds to a hands-on lab that can be run on the HIVE kit. The aesthetic is deliberately hacker-themed to engage a 13–16 audience. 

**Zero to Secure (Main Textbook) Labs Workbook** 213+ pages across 3 modules 6 hands-on agent missions Module 01: OS & Linux Lab 01: Intro to Wireshark The command line, filesystem, Lab 02: Network Traffic Analysis permissions, processes Lab 03: Network Scanning Lab 04: Password Attack & Security Testing Module 02: Network Fundamentals Lab 05: SSH Attack & SIEM Log Analysis TCP/IP, ports, protocols, Lab 06: FTP Attack & SIEM Log Analysis packet analysis, scanning 

Module 03: Security Fundamentals Threats, attacks, defense, honeypots, logging, SIEM 

Each lab connects directly to the HIVE kit. Students run real attacks, see real data. 

## **Five callout types are used throughout the books** 

Confidential — For Judging Panel Use    Page 3 

H.I.V.E. — Portable Cybersecurity Education Kit   |   Non-Technical Project Overview 

AGENT TASK: A mission to complete on the HIVE kit TIP: Helpful shortcut or expert advice ALERT: Common mistake to avoid NOTE: Extra background knowledge LAB CONNECTOR Points to the exact lab in the workbook 

Confidential — For Judging Panel Use    Page 4 

H.I.V.E. — Portable Cybersecurity Education Kit   |   Non-Technical Project Overview 

## **3. How the Network Works: Three Nodes** 

Inside the HIVE kit, there is a real working computer network. Three "nodes" (computers or devices) each play a distinct role in a live attack simulation. Understanding each role is the key to understanding the whole system. 

**Kali Linux The What:** This computer runs attack tools against the honeypot. It is the **Attacker** "bad guy" in the simulation. **01 How:** Runs Nmap (scans for open ports), Hydra (guesses passwords), and Metasploit (launches exploits). Controlled by the teacher or an advanced student. **Cowrie + What:** This computer pretends to be a vulnerable server. It **Dionaea the** deliberately lets attackers in and records everything they do. **02 How:** Cowrie handles SSH and Telnet attacks. Dionaea handles **Honeypot** HTTP, FTP, SMB, MySQL, and MSSQL attacks. Every command, connection, and file is logged to structured JSON data. **HIVE SIEM The What:** The React dashboard connects directly to the Kali node to **Monitor** receive live logs and display them on the touchscreen. **03 How:** Streams data in real time via WebSocket. Visualizes attack timelines, protocol breakdowns, severity levels, and individual event payloads. Runs in a web browser on the kit's touchscreen. 

## **The Traffic Flow step by step** 

1.  A student presses "Run SSH Brute Force" on the Kali computer. 

2.  Kali sends hundreds of logins attempts to the Honeypot over the network switch. 

3.  The switch keeps Kali and the Honeypot on separate VLANs (isolated lanes), preventing accidental damage. 

4.  The Honeypot accepts the connections and records every single attempt. 

5.  Cowrie formats the data as structured JSON (a computer-readable format). 

6.  The SIEM dashboard receives the data via WebSocket and instantly displays it. 

7.  Students watch the attack unfold in real time on the touchscreen. 

8.  A student clicks a log entry the JSON payload inspector shows the raw data of that exact attack. 

Confidential — For Judging Panel Use    Page 5 

H.I.V.E. — Portable Cybersecurity Education Kit   |   Non-Technical Project Overview 

## **4. Project Lifecycle How It Was Built** 

The project was developed across five distinct phases. Each phase built on the previous one, creating a cohesive product rather than a collection of parts. 

## **PHASE 1 Research** & Requirements 

Before any hardware was ordered or code was written, the team identified the exact gap in cybersecurity education: students need to see and do, not just read. This phase involved analyzing what tools professional security analysts use (SIEM platforms, honeypots, penetration testing suites) and defining which capabilities could be replicated at a student scale. 

- Researched enterprise SIEM tools (Splunk, IBM QRadar) to understand what to build 

- Identified Cowrie and Dionaea as appropriate open-source honeypot software 

- Defined the target audience: students aged 13–16 with no prior experience 

- Decided on a portable, self-contained form factor (no external network dependency) 

- Mapped the curriculum to three modules: OS & Linux, Networking, Security 

## **PHASE 2 Hardware** Design & Assembly 

With requirements defined, the physical hardware was selected, ordered, and assembled. The acrylic enclosure was designed to be both functional (all cables managed, all components accessible) and visually striking (clear sides so students can see the hardware working). 

- Selected two Raspberry Pi 4 (4 GB RAM) boards as the computing nodes 

- Chose the TP-Link SG2210P managed switch for VLAN support and port mirroring 

- Integrated a WIMAXIT touchscreen for the live dashboard display 

- Designed the custom clear acrylic enclosure with cable management 

- Added a perimeter RGB LED strip colors change with system attack state 

- Configured 802.1Q VLAN segmentation (attacker and honeypot on separate lanes) 

- Enabled port mirroring on the switch so the monitor node can see all traffic 

## **PHASE 3 Software** Development 

The HIVE SIEM dashboard was built entirely from scratch using React and TypeScript. All simulation logic, data types, and UI components were custom-coded. The honeypot software (Cowrie and Dionaea) was configured and integrated with the dashboard via WebSocket. 

Confidential — For Judging Panel Use    Page 6 

H.I.V.E. — Portable Cybersecurity Education Kit   |   Non-Technical Project Overview 

## **Frontend Architecture (how the website is built)** 

## **Component Structure** 

App.tsx Root that loads all sections Nav Navigation bar at top Hero Opening animated section Stats Counter cards (scroll animation) Products Three-slide carousel SiemDemo Interactive SIEM simulation Mission Mission statement section Architecture Network diagram SVG Team Team profiles section CTA Call-to-action section Footer Site footer 

## **Key Technical Files** 

siemSimulation.ts All attack event logic (generates fake log entries for the demo) hexCanvas.ts Animated hexagon background (cursor-reactive, uses canvas API) useScrollReveal.ts Scroll-in animations (uses IntersectionObserver) useCountUp.ts Number counter animation (counts up when element scrolls into view) tokens.css All design variables (colours, fonts) 

## **The SIEM Simulation Engine** 

The interactive demo on the website uses a simulation engine (siemSimulation.ts) to generate realistic attack events without requiring the actual kit hardware. This allows judges and visitors to experience the dashboard live in their browser. The simulation generates randomised events from a pool of 15 real attack types, across 6 protocols, from 6 simulated IP addresses. 

## **Attack types simulated (all based on real cybersecurity scenarios)** 

SSH brute force attacker guesses root/admin passwords repeatedly SSH session established attacker gains access to the server Command execution attacker runs "whoami", "cat /etc/passwd" on the victim server SMB EternalBlue exploit the same vulnerability used by WannaCry ransomware (2017) WannaCry propagation attempt ransomware spreading across the network HTTP phishing portal a fake login page to steal credentials FTP malware upload attacker tries to upload a malicious file MySQL root auth bypass attacker attempts database takeover MSSQL credential brute force attacking a Microsoft SQL Server 

## **PHASE 4** Curriculum & Book Writing 

Writing the two books was treated as a parallel product development effort, not an afterthought. Each chapter was written with a specific learning outcome and a corresponding lab exercise. The visual identity of the books hacker terminal aesthetic, cyan and purple accents, monospace fonts was designed to appeal to the 13–16 age group without sacrificing academic rigour. 

- Wrote all three modules of Zero to Secure (213+ pages) 

- Developed 6 structured lab exercises for the Labs Workbook 

- Created 5 callout types for consistent pedagogical signposting 

Confidential — For Judging Panel Use    Page 7 

- H.I.V.E. — Portable Cybersecurity Education Kit   |   Non-Technical Project Overview 

   - Aligned each lab to the exact kit configuration (IP addresses, port numbers, tools) 

   - Reviewed for age-appropriateness while maintaining professional depth 

## **PHASE 5** Integration & Presentation 

The final phase brought all four products together. The website was built as a presentationgrade showcase of the entire ecosystem. The interactive SIEM demo was created to allow judges and visitors to experience the dashboard without needing the physical hardware present. 

- Built the full product website (this document describes its code architecture) 

- Implemented scroll-reveal animations for progressive section discovery 

- Created the animated hexagon background (cursor-reactive, canvas-based) 

- Built the three-slide product carousel with touch/swipe and keyboard support 

- Integrated the interactive SIEM demo with pause/resume/speed controls 

- Created the network topology SVG diagram with animated data packets 

- Completed the book detail panels (chapter contents, lab listings) 

Confidential — For Judging Panel Use    Page 8 

H.I.V.E. — Portable Cybersecurity Education Kit   |   Non-Technical Project Overview 

## **5. Website Sections: What Each One Does** 

The HIVE project website is itself a product. It is a scrolling single-page application with ten sections. Here is a plain-English guide to each section and its purpose. 

|**Section**|**What it is & why it exists**|
|---|---|
|**Nav (Navigation)**|The menu bar at the top of every page. Contains links to scroll to Products,<br>the SIEM Demo, Architecture, and Team sections. Also houses the HIVE<br>logo. Stays fixed at the top as the user scrolls always accessible.|
|**Hero**|The opening "landing" section. Contains the headline, a short description of<br>the kit, two call-to-action buttons, and an animated device mockup. The<br>animated hexagon background (cursor-reactive) creates the hacker aesthetic.<br>Purpose: immediately communicate what HIVE is and invite the user to<br>explore.|
|**Stats**|Four counter cards that animate upward when the section scrolls into view.<br>Shows: number of attack events simulated, protocols covered, pages in the<br>book, and lab exercises. Purpose: give quick, impressive numbers that<br>convey scope at a glance.|
|**Products**|A three-slide carousel showcasing each product. Slide 1: the HIVE Kit<br>(hardware). Slide 2: the SIEM dashboard. Slide 3: the two books. Each slide<br>has a description, feature list, and a visual (kit image viewer / dashboard<br>mockup / interactive book cards). The books expand to show their chapter<br>contents when clicked.|
|**SIEM Demo**|The centerpiece interactive section. A fully functional SIEM dashboard<br>simulation running live in the browser. Users can pause/resume, change<br>speed, filter by protocol, click log entries to inspect JSON payloads, and<br>watch the attack timeline and severity donut chart update in real time. No kit<br>hardware required.|
|**Mission**|A text section explaining the educational mission behind HIVE. Covers the<br>problem with traditional cybersecurity education, the philosophy of learning by<br>doing, and the intended impact on students aged 13–16.|
|**Architecture**|Three node cards (Kali, Honeypot, SIEM) followed by an interactive SVG<br>network topology diagram. The diagram shows the physical connections<br>between devices, animated data packets travelling across the lines, and<br>VLAN segmentation labels. Purpose: help technical judges understand the<br>real network infrastructure.|
|**Team**|Profile cards for each team member. Shows name, role, and a brief<br>description of their contribution to the project.|
|**CTA**|Call-to-action section. Encourages visitors to get in touch, see a demo, or<br>request more information. Contains buttons and contact details.|
|**Footer**|Bottom of the page. Contains copyright, project year, and any secondary<br>links.|



Confidential — For Judging Panel Use    Page 9 

H.I.V.E. — Portable Cybersecurity Education Kit   |   Non-Technical Project Overview 

## **9. One-Page Summary** 

If you have time to read only one section, this is it. 

## **H.I.V.E.** 

_Portable Cybersecurity Education Kit_ 

## **The Problem** 

Students learn cybersecurity from books and videos. 

They never experience a real attack. School equipment is too expensive or too simple. Graduates enter the workforce unprepared. 

## **The Solution** 

A portable, plug-and-play network in a box. Real attack tools vs real honeypot software. Live dashboard on a built-in touchscreen. Two companion books to guide learning. 

**HIVE Kit SIEM Dashboard Zero to Secure Labs Workbook** (Hardware) (Software) (Textbook) (Exercises) 

## **The Three-Node Attack Chain** 

Node 01 KALI LINUX (attacker): Runs Nmap, Hydra, Metasploit to attack the honeypot. Node 02 COWRIE + DIONAEA (honeypot): Logs every attack to structured JSON. Node 03 HIVE SIEM (monitor): Streams live data to the touchscreen dashboard. 

## **The Five Development Phases** 

Phase 1: Research & Requirements defined the gap in cybersecurity education Phase 2: Hardware Design & Assembly built the acrylic enclosure and network Phase 3: Software Development coded the dashboard in React & TypeScript Phase 4: Curriculum & Book Writing wrote 213+ pages across two books Phase 5: Integration & Presentation built the showcase website 

## _**"Real attacks. Real data. Real learning."**_ 

Confidential — For Judging Panel Use    Page 10 

