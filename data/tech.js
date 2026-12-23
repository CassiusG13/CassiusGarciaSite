/* =========================================================
   TECH CARDS — edit this list to add, remove or reorder.
   Same fields as data/basketball.js:
     type, title, org, orgFull (optional, back + list view),
     dates, icon (court | film | chart | tv | badge | code | team | flask | rocket),
     logo + logoAlt (optional logo file), image + imageAlt (optional photo), imagePos ("50% 20%") + imageZoom (1 = normal, 0.9 = a bit farther) + imageLift ("15%" raises the photo), stats (3 pairs),
     details, skills, link { href, label } or null
   ========================================================= */
window.CARDS = [
  {
    type: "Leadership",
    title: "Involvement Officer",
    org: "DevNet · Colorado State",
    orgFull: "DevNet (Developers Network) · Colorado State University",
    dates: "Aug 2024 – May 2026",
    icon: "team",
    image: "images/devnet.jpg",
    imageAlt: "Cassius with six DevNet teammates in front of NASA and USDA Forest Service banners",
    imagePos: "28% 50%",
    imageZoom: 0.9,
    stats: [["3", "hackathons"], ["Largest", "CS club at CSU"], ["+30%", "student engagement"]],
    details: [
      "Helped run hackathons with NASA, USDA, AWS, Databricks and ESRI, including a 24-hour climate tech event.",
      "Gave live technical troubleshooting so every team finished a working project.",
      "Contributed to the hackathon recap NASA published, and earned a joint recommendation letter from NASA and USDA leadership."
    ],
    skills: ["Technical troubleshooting", "Mentoring", "Event operations", "Stakeholder communication", "Partnerships"],
    link: { href: "https://www.nasa.gov/learning-resources/coders-approaches-to-challenge/", label: "NASA recap" }
  },
  {
    type: "AI tool",
    title: "GA Outreach Automation",
    org: "Full-stack app · Python, Flask, Claude API",
    dates: "Aug 2025 – May 2026",
    icon: "rocket",
    image: "images/gaoutreach.jpg",
    imageAlt: "Screenshot of the GA Outreach app: a form for a coach bio page URL, email and mutual contact, with a Generate Email button",
    imagePos: "33% 50%",
    imageZoom: 1,
    stats: [["<60 sec", "per email (was 15 min)"], ["3", "APIs connected"], ["Full-stack", "web app"]],
    details: [
      "Scrapes a coach's bio page and uses Claude to pull out their name, title and school.",
      "Writes a personalized email in my voice, schedules it for 6:19am the next weekday and attaches my resume.",
      "Logs every email to Google Sheets, so each run leaves an audit trail.",
      "I reviewed and tested all the AI-generated code. The tool led to responses and informational calls."
    ],
    skills: ["Python", "Flask", "Claude API", "Gmail & Sheets APIs", "OAuth 2.0", "BeautifulSoup"],
    link: { href: "https://github.com/CassiusG13/GA-Outreach-", label: "GitHub" }
  },
  {
    type: "Machine learning",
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
    type: "Research",
    title: "Innovation Intern",
    org: "United in STEMM · Colorado State",
    dates: "Aug 2025 – May 2026",
    icon: "flask",
    image: "images/stemm.jpg",
    imageAlt: "Group photo of the United in STEMM cohort at Colorado State",
    imagePos: "57% 58%",
    imageZoom: 1.15,
    imageLift: "16%",
    stats: [["10", "person team"], ["Only", "computer scientist"], ["FKBP5", "gene studied"]],
    details: [
      "Managed the team's research data on FKBP5 as a biomarker for osteoarthritis severity.",
      "Got the team to agree on a research question by having everyone vote for someone else's idea.",
      "Pitched the question to CSU deans and won approval and funding, which established a new student research lab.",
      "Presented the year-long project at MURALS, CSU's undergraduate research symposium."
    ],
    skills: ["Data management", "Research design", "Project leadership", "Presenting"],
    link: null
  },
  {
    type: "Software engineering",
    title: "Team Web App",
    org: "CS 314 Software Engineering · Colorado State",
    dates: "Fall 2024",
    icon: "code",
    image: "images/webapp.jpg",
    imageAlt: "Large group photo of students and organizers at a CSU computer science event",
    imagePos: "50% 52%",
    imageZoom: 1,
    imageLift: "10%",
    stats: [["5–6", "person Scrum team"], ["REST", "API services"], ["CI/CD", "+ code reviews"]],
    details: [
      "Added features to a customer's existing single-page web app backed by RESTful API services.",
      "Worked in sprints with stand-ups, requirements tracking and a remote teammate.",
      "Used test-driven development, pull-request code reviews and continuous integration."
    ],
    skills: ["Agile / Scrum", "REST APIs", "Test-driven development", "Code review", "CI/CD"],
    link: null
  },
  {
    type: "Toolkit",
    title: "Technical Toolkit",
    org: "B.S. Computer Science · Colorado State",
    dates: "2026",
    icon: "badge",
    image: "images/toolkit.jpg",
    imageAlt: "NASA hackathon award with NASA and USDA challenge coins on a notebook",
    imagePos: "45% 50%",
    imageZoom: 1,
    stats: [["5", "languages"], ["B.S.", "computer science"], ["3.2", "GPA, Dean's List"]],
    details: [
      "Languages: Python, Java, C++, JavaScript and SQL, plus Bash and Assembly from coursework.",
      "Data: Database Systems (SQL), Data Wrangling, Machine Learning, Applied Statistics.",
      "Software and security: Software Engineering, Software Testing, Algorithms, Operating Systems, Systems Security, Modern Cybersecurity."
    ],
    skills: ["Git & GitHub", "Jupyter", "Flask", "pandas", "scikit-learn"],
    link: null
  }
];
