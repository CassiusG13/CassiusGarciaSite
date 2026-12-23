/* =========================================================
   BASKETBALL CARDS — edit this list to add, remove or reorder.
   Each card:
     type     small label on the front (top left)
     title    role or project name
     org      organization or context (front)
     orgFull  optional longer version for the back and list view
     dates    shown on the front (top right)
     icon     placeholder icon: court | film | chart | tv | badge | code | team | flask | rocket
     logo     optional logo file, e.g. "images/logos/nuggets.png" (transparent PNG or SVG)
     logoAlt  name of the organization, for screen readers
     image    optional photo path, e.g. "images/nuggets.jpg" (replaces the icon)
     imageAlt describe the photo for screen readers
     imagePos optional, slides the photo: "50% 20%" (left-right %, top-bottom %)
     imageZoom optional, 1 = normal, 1.3 = 30% closer, 0.9 = a bit farther
     imageLift optional, "15%" raises the photo so faces sit above the text panel
     stats    exactly 3 pairs: [value, label]
     details  2–5 short sentences for the back
     skills   short tags for the back
     link     optional { href, label }
   ========================================================= */
window.CARDS = [
  {
    type: "Coaching",
    title: "Youth Basketball Coach",
    org: "Denver Nuggets Youth Basketball",
    orgFull: "Denver Nuggets Youth Basketball · Kroenke Sports & Entertainment",
    dates: "2023 – Present",
    icon: "court",
    image: "images/nuggets.jpg",
    imageAlt: "Cassius in a Denver Nuggets Basketball Academy shirt, holding a basketball and pointing at the camera",
    imagePos: "50% 15%",
    imageZoom: 1,
    stats: [["5", "seasons"], ["1000+", "athletes"], ["Clinic", "plan designer"]],
    details: [
      "Coach 1-day clinics and 3-day camps for ages 6–14 using the official Nuggets practice model, and design my own clinic plans.",
      "Worked a clinic with David Adelman and the Nuggets assistant coaching staff.",
      "Sit on the hiring board, help lead new-coach orientation and run halftime and timeout events at Nuggets games.",
      "Traveled to NBA All-Star Weekend and attended coaching sessions with NBA staffs, including OKC's Mark Daigneault."
    ],
    skills: ["Practice planning", "Youth development", "Clinic design", "Hiring & onboarding", "Game-night events"],
    link: null
  },
  {
    type: "Operations",
    title: "Team Manager",
    org: "Colorado State Women's Basketball · 2025–\u206026 season",
    dates: "Aug 2025 – May 2026",
    icon: "film",
    image: "images/manager.jpg",
    imageAlt: "NCAA March Madness video board over an empty arena court before a tournament game",
    imagePos: "50% 30%",
    imageZoom: 1,
    stats: [["27–8", "record"], ["Champs", "Mountain West"], ["NCAA", "1st Round appearance"]],
    details: [
      "Filmed practices and uploaded film to Synergy for the coaching staff, and sat in on team film sessions.",
      "Studied opponent film to learn their sets and help prepare the scout team.",
      "Ran day-to-day operations under Assistant Coach Rico Burkett: equipment, drills, warmups and the practice clock.",
      "Traveled for away games and the NCAA Tournament under NCAA protocols and sponsorship compliance."
    ],
    skills: ["Film & Synergy", "Scout prep", "Practice operations", "Travel logistics", "NCAA compliance"],
    link: null
  },
  {
    type: "Analytics",
    title: "NBA Game Outcome Prediction",
    org: "Machine learning project · Python, scikit-learn",
    dates: "Jan – May 2026",
    icon: "chart",
    image: "images/gameoutcome.jpg",
    imageAlt: "Ball Arena scoreboard showing Nuggets Win after a game",
    imagePos: "50% 25%",
    imageZoom: 1,
    stats: [["68.7%", "accuracy"], ["8,290", "games"], ["+13 pts", "over home-team pick"]],
    details: [
      "Predicts regular-season winners from team stats: SRS, net, offensive and defensive rating, pace, turnover rate and true shooting.",
      "Built each feature as a home-minus-away difference to capture the matchup.",
      "Trained on the 2018–22 seasons and tested on 2023–24, so no future games leaked into training.",
      "Compared four models; SRS and net rating were the strongest predictors."
    ],
    skills: ["Python", "pandas", "scikit-learn", "Feature engineering", "Model evaluation"],
    link: { href: "https://github.com/CassiusG13/NBA-Game-Outcome-Prediction", label: "GitHub" }
  },
  {
    type: "Analytics",
    title: "NBA Viewership & Fan Engagement",
    org: "Data science project",
    dates: "Jan – May 2025",
    icon: "tv",
    image: "images/viewership.jpg",
    imageAlt: "NBA All-Star 2025 banners hanging over a basketball court",
    imagePos: "50% 25%",
    imageZoom: 1,
    stats: [["Python", "language used"], ["5", "decades spanned"], ["Jupyter", "pandas, Matplotlib"]],
    details: [
      "Tested the \"NBA ratings are declining\" story with Finals box scores, viewership, piracy and cable-vs-streaming data.",
      "Showed the game is faster and more efficient than ever, using pace and effective field goal percentage.",
      "Found fans haven't left; they've moved to digital platforms that cable ratings and League Pass blackouts miss.",
      "Verdict: the NBA isn't in decline, it's in transition, and how it's measured needs to catch up."
    ],
    skills: ["Python", "pandas", "Matplotlib", "Data storytelling", "Sports media"],
    link: { href: "https://github.com/CassiusG13/NBA-Viewership-Analysis-", label: "GitHub" }
  },
  {
    type: "Credentials",
    title: "Coaching Credentials",
    org: "USA Basketball · Positive Coaching Alliance · HSI",
    dates: "Current",
    icon: "badge",
    image: "images/credentials.jpg",
    imageAlt: "Cassius in a green CSU Rams jacket in front of an NCAA March Madness backdrop",
    imagePos: "50% 20%",
    imageZoom: 1,
    stats: [["Gold", "USA\u00a0Basketball license"], ["PCA", "certified"], ["CPR/AED", "certified"]],
    details: [
      "USA Basketball Gold Coach License.",
      "Positive Coaching Alliance certified.",
      "CPR/AED (Adult) certified through the Health & Safety Institute.",
      "Minor in Sports Management at Colorado State, including a Sport Management Internship, Executing Influence in Sport Organizations and Sport and the Law."
    ],
    skills: ["Player safety", "Positive coaching", "Sport management", "Sport law"],
    link: null
  }
];
