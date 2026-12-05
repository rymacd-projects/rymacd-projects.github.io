/* =====================================================================
   EDIT THIS FILE TO UPDATE YOUR WEBSITE
   ---------------------------------------------------------------------
   - Change your name, intro and links in the "profile" part.
   - Add a project by copying one { ... } block inside "projects".
   - Put the project's files in the "files" folder and point to them.
   - Leave a value as "" to hide it.

   Section types you can use inside a project's "sections" list:
     { type: "excel",    label: "...", file: "files/name.xlsx" }      -> searchable, sortable table of every sheet
     { type: "csv",      label: "...", file: "files/name.csv" }       -> same, for a .csv file
     { type: "notebook", label: "...", file: "files/name.ipynb" }     -> Jupyter notebook with code and outputs
     { type: "pdf",      label: "...", file: "files/name.pdf" }       -> PDF shown page by page
     { type: "tableau",  label: "...", url: "https://public.tableau.com/views/..." }  -> live Tableau Public embed
     { type: "image",    label: "...", file: "files/name.png", caption: "..." }
     { type: "text",     label: "...", text: `## Heading\nParagraph...\n- bullet` }
   ===================================================================== */

window.SITE = {
  profile: {
    name: "Ryan MacDonald",
    pageTitle: "Ryan MacDonald Portfolio", // the title on the browser tab
    photo: "files/ryan.jpg", // e.g. "files/ryan.jpg" (shown in a circle next to your name)
    roles: ["Data & Operations Analyst", "App Builder", "Music Producer"],
    // Wrap a word in *asterisks* to show it in italics.
    intro:
      "Explore my interactive data project, my verified data analytics credential and my résumé, plus *Ensemble*, my music app for producers, and my own music on Spotify.",
    email: "riemack@gmail.com",
    phone: "(+1) 781-775-8980",
    location: "Boston, MA, USA",
    linkedin: "https://www.linkedin.com/in/jryanmacdonald/",
    github: "https://github.com/rymacd-projects",
    resume: "",       // e.g. "files/Resume.pdf"
    // Shown in alphabetical order automatically. "about" is the description shown on hover.
    skills: [
      { name: "APIs", about: "Pulling data from web services and connecting tools together through their APIs." },
      { name: "Jupyter Notebook", about: "Interactive notebooks for writing Python, exploring data and showing results step by step, like the capstone notebook below." },
      { name: "Claude Code", about: "Building and shipping software with Anthropic's AI coding agent, right from the terminal." },
      { name: "CRMs", about: "Managing customer data, pipelines and reporting in customer relationship management systems." },
      { name: "Data Analysis Expressions (DAX)", about: "The formula language for calculated columns and measures in Power BI." },
      { name: "Data cleaning", about: "Finding and fixing missing, duplicate and inconsistent records so the analysis can be trusted." },
      { name: "Data governance", about: "Rules for data quality, access, privacy and compliance, such as GDPR." },
      { name: "Data modeling", about: "Structuring tables and relationships so data is easy to query and report on." },
      { name: "Data storytelling", about: "Turning findings into a clear narrative with visuals for non-technical audiences." },
      { name: "Data visualization", about: "Choosing the right chart to show patterns, comparisons and trends." },
      { name: "Generative AI", about: "Using large language models and well-written prompts to analyze and create." },
      { name: "Linear regression", about: "Modeling how variables relate, minimizing residuals and checking fit with RMSE." },
      { name: "Machine learning", about: "Training models that learn patterns from data to predict or classify." },
      { name: "Matplotlib", about: "Python's core plotting library for fully custom charts." },
      { name: "Microsoft Excel", about: "Cleaning, analyzing and presenting data with formulas, pivot tables and charts." },
      { name: "Pandas", about: "Python library for loading, cleaning, reshaping and analyzing tables of data." },
      { name: "Plotly", about: "Python library for interactive, web-ready charts." },
      { name: "Power BI", about: "Microsoft's tool for interactive dashboards and business reports." },
      { name: "Python", about: "Programming language for data analysis, automation and scripting." },
      { name: "Seaborn", about: "Python library for statistical charts, built on Matplotlib." },
      { name: "Sentiment analysis", about: "Measuring whether text like reviews or posts is positive, negative or neutral." },
      { name: "SQL", about: "Querying, joining, filtering and aggregating data in relational databases." },
      { name: "Statistics", about: "Summarizing data and testing whether results are significant, not just chance." },
      { name: "Swift", about: "Apple's programming language for Mac and iOS apps; Ensemble is written in Swift and SwiftUI." },
      { name: "Tableau", about: "Building interactive dashboards and data stories, like the capstone below." },
      { name: "Terminal Commands", about: "Working from the command line to run scripts, manage files and use Git." },
      { name: "Web scraping", about: "Collecting data from websites with code, following ethical scraping practices." },
      { name: "Xcode", about: "Apple's development environment for building Mac and iOS apps in Swift, like Ensemble." },
    ],
  },

  /* ---- Apps tab: copy a { ... } block to add another app ---- */
  apps: [
    {
      name: "Ensemble",
      screenshot: "files/ensemble-screen.jpg?v=1796095313", // preview shown to the right of the description
      icon: "files/ensemble-icon.png?v=1796094483",
      summary:
        "The premier music producer app for Mac. It keeps all your songs in one Spotify-style library, organizes them into playlists, posts them to beat and distribution sites, and checks them for samples.",
      features: [
        "Music library with AI-generated creative names, BPM, duration, notes and drag-and-drop playlists",
        "Cover art auto-cropped to the 3000 × 3000 size Spotify asks for",
        "Upload flow for BeatStars, Traktrain, Airbit and DistroKid",
        "Sample Finder that listens with Shazam and searches WhoSampled and Google",
        "Spotify-style player bar with keyboard shortcuts",
      ],
      tools: ["Swift", "SwiftUI", "macOS 14+"],
      url: "https://github.com/rymacd-projects/Ensemble",
      linkLabel: "Download on GitHub",
    },
  ],

  /* ---- Certification tab ---- */
  certification: {
    title: "Data Analytics Certified",
    issuer: "General Assembly",
    url: "https://badges.parchment.com/public/assertions/EiqiVhU6QAGPXk1CfAiCZQ",
    description:
      "Badge earners who've successfully completed the General Assembly Data Analytics Bootcamp committed themselves to an immersive educational experience where they received the best of live learning and expert-led practice in data analytics. They've learned in-demand skills in data acquisition and cleaning with SQL, along with Tableau, Python, and Power BI skills, statistics and math for data analysts, and analysis and interpretation with Excel—plus a 360-degree view of AI—from the foundational principles of generative AI to how to write effective prompts. General Assembly Data Analytics Bootcamp grads are motivated and ready to excel in data analytics careers.",
    criteria: [
      { group: "Data Quality & Ethical Practices", items: [
        "Identified limitations and quality issues in unfamiliar datasets, including missing data or unreliable sources.",
        "Diagnosed missing data types and assessed dataset reliability using an established checklist.",
        "Explained ethical and regulatory issues in data acquisition, including GDPR and landmark data governance legislation.",
        "Applied ethical data scraping principles to real-world scenarios.",
      ] },
      { group: "Statistic Analysis & Modeling", items: [
        "Differentiate between key descriptive statistics, such as mean and median, and their appropriate use.",
        "Applied linear regression principles, minimizing residuals and evaluating models using RMSE.",
        "Chose and justified appropriate models to solve given problems, identifying independent variables and considering bias in data and models.",
        "Conducted exploratory data analysis in Pandas and evaluated metric significance.",
      ] },
      { group: "Tools & Techniques", items: [
        "Used tools such as SQL, Excel, Tableau, and Python to compute statistics, clean data, and analyze datasets.",
        "Applied syntax and commands to clean, transform, and analyze data while debugging queries and applying Boolean logic in SQL.",
        "Selected appropriate visualizations to communicate insights effectively",
        "Created data visualizations using tools like Matplotlib, Seaborn, and Plotly.",
        "Deployed a Python script on a cloud service to demonstrate continuous monitoring and analysis.",
      ] },
      { group: "Analytical Workflow & Communication", items: [
        "Followed the analytics workflow to plan and implement full data analyses, selecting appropriate calculations and determining required data cleaning or manipulation.",
        "Demonstrated algorithmic thinking by breaking down complex analytical questions into smaller steps.",
        "Delivered a concise technical presentation to a non-technical audience.",
      ] },
      { group: "Data Governance & Agile Methodologies", items: [
        "Identified advantages and disadvantages of relational and non-relational databases.",
        "Explored agile working frameworks, including Scrum and Kanban, and their applications in collaborative projects.",
        "Demonstrated understanding of continuous analysis processes and data governance best practices.",
      ] },
    ],
  },

  /* ---- Resume tab: the PDF, plus hover descriptions for the Tools & Skills and Core Competencies boxes ---- */
  resume: {
    pdf: "files/Ryan_MacDonald_Resume.pdf?v=2",
    tools: [
      { name: "Data Analytics (Cleaning, Modeling, Visualization, Storytelling, Governance)", about: "The full analytics workflow: cleaning and modeling data, charting it, telling its story and keeping it well governed." },
      { name: "Statistics", about: "Summarizing data and testing whether results are significant, not just chance." },
      { name: "Linear Regression", about: "Modeling how variables relate, minimizing residuals and checking fit with RMSE." },
      { name: "Machine Learning", about: "Training models that learn patterns from data to predict or classify." },
      { name: "Sentiment Analysis", about: "Measuring whether text like reviews or posts is positive, negative or neutral." },
      { name: "Web Scraping", about: "Collecting data from websites with code, following ethical scraping practices." },
      { name: "Generative AI", about: "Using large language models and well-written prompts to analyze and create." },
      { name: "Python (Pandas, Matplotlib, Seaborn, Plotly)", about: "Python with its core data libraries: Pandas for tables, and Matplotlib, Seaborn and Plotly for charts." },
      { name: "SQL", about: "Querying, joining and aggregating data in relational databases." },
      { name: "PostgreSQL", about: "A widely used open-source relational database." },
      { name: "MongoDB", about: "Document database that stores flexible, JSON-like records." },
      { name: "APIs", about: "Pulling data from web services and connecting tools together through their APIs." },
      { name: "SDKs", about: "Software development kits: ready-made code libraries for building on a platform." },
      { name: "Jupyter Notebook", about: "Interactive notebooks for writing Python, exploring data and showing results step by step." },
      { name: "Tableau", about: "Interactive dashboards and data stories." },
      { name: "Power BI", about: "Microsoft's tool for interactive dashboards and business reports." },
      { name: "DAX", about: "Data Analysis Expressions, the formula language for measures in Power BI." },
      { name: "Microsoft Excel", about: "Spreadsheets for analysis and reporting with formulas, pivot tables and charts." },
      { name: "Mixpanel", about: "Product analytics for tracking user events, funnels and retention." },
      { name: "Kibana", about: "Search and dashboards for exploring log and event data." },
      { name: "Salesforce", about: "CRM platform for managing customers, sales pipelines and reports." },
      { name: "Zendesk", about: "Customer support platform for ticketing, help centers and support reporting." },
      { name: "Claude", about: "Anthropic's AI assistant for writing, analysis and coding." },
      { name: "ChatGPT", about: "OpenAI's AI assistant for research, drafting and automating answers." },
      { name: "Gemini", about: "Google's AI assistant and model family." },
      { name: "Swift", about: "Apple's programming language for Mac and iOS apps." },
      { name: "Xcode", about: "Apple's development environment for building Mac and iOS apps." },
      { name: "Twilio", about: "Platform for SMS, voice calls and phone verification inside apps." },
      { name: "Authy", about: "Twilio's two-factor authentication app and service." },
      { name: "Stripe", about: "Online payments, subscriptions and refunds." },
      { name: "Plaid", about: "Service that securely connects apps to users' bank accounts." },
      { name: "PayPal", about: "Online payments and refunds." },
      { name: "Jira", about: "Issue and project tracking for software teams." },
      { name: "Notion", about: "Workspace for documentation, knowledge bases and project boards." },
      { name: "Figma", about: "Collaborative design tool for interfaces, mockups and prototypes." },
      { name: "Trello", about: "Kanban-style boards for organizing tasks." },
      { name: "Slack", about: "Team messaging and collaboration." },
      { name: "Google Workspace", about: "Gmail, Docs, Sheets, Drive and Google's other work apps." },
      { name: "Okta", about: "Single sign-on and identity management for company apps." },
      { name: "1Password", about: "Password manager for securely sharing credentials across a team." },
      { name: "iBoss", about: "Cloud security platform for web filtering and network protection." },
      { name: "AWS VPN", about: "Amazon Web Services VPN for secure access to company networks." },
      { name: "GitHub", about: "Hosting, versioning and collaborating on code with Git." },
      { name: "Command Line / Terminal", about: "Working from the command line to run scripts, manage files and use Git." },
    ],
    core: [
      { name: "Support Operations", about: "Building and running the systems, tools and workflows behind a support team." },
      { name: "Customer Success", about: "Helping customers get real value from a product so they stay and grow." },
      { name: "Customer Relationship Management", about: "Managing customer data and relationships, often in a CRM." },
      { name: "Quality Assurance", about: "Checking that work, documentation and products meet a set standard." },
      { name: "On-Call Specialist", about: "Responding to urgent issues outside normal hours." },
      { name: "Process Design", about: "Mapping and improving how work gets done so it scales." },
      { name: "Reporting & Data Analysis", about: "Turning raw data into reports and insights for decisions." },
      { name: "Escalation & Incident Management", about: "Routing urgent issues to the right people and coordinating the fix." },
      { name: "Trust & Safety", about: "Protecting users and the platform from fraud, abuse and risk." },
      { name: "SLA Management", about: "Setting and meeting response-time targets for customers." },
      { name: "Cross-Functional Collaboration", about: "Working across Product, Engineering, QA and Legal toward shared goals." },
      { name: "Knowledge Base Management", about: "Writing and maintaining help articles and internal documentation." },
      { name: "Data Compliance", about: "Handling personal data in line with laws like GDPR and CCPA." },
      { name: "Revenue Operations", about: "Aligning support, payments and data processes so revenue is protected and grows." },
      { name: "User Retention", about: "Keeping customers active and subscribed over time." },
      { name: "AI Implementation", about: "Bringing AI tools into everyday workflows and tuning them over time." },
      { name: "Team Leadership", about: "Hiring, onboarding, training and guiding a team." },
    ],
  },

  /* ---- Music tab: paste the Spotify link of an artist, album, track or playlist ---- */
  music: {
    spotify: "https://open.spotify.com/artist/4fP9JRoe2FJYuqpwqZtTSU",
  },

  projects: [
    {
      id: "eu-heat",
      title: "Who is most at risk from Europe's rising heat?",
      summary:
        "An analysis of projected temperature-related mortality in 854 European cities, looking for the regions and age groups most exposed to excess heat, so policymakers and the public can prepare.",
      tools: ["Excel", "Python", "Tableau"],
      stats: [
        { value: "854", label: "European cities" },
        { value: "30", label: "countries" },
        { value: "4,270", label: "rows after cleaning" },
        { value: "Milan", label: "highest average excess heat" },
      ],
      finding:
        "Southern Europe, led by Milan, Rome, Naples and Athens, faces the most excess heat, and the oldest age groups carry the greatest risk. Milan appears on both the hottest and coldest lists.",
      sections: [
        {
          type: "heat-story",
          label: "Interactive story",
          data: "data/cities.json",
          // One step per Tableau story point. view: regions | map | regionbars | topcities | grid
          // metric: heat | cold | death
          steps: [
            { title: "Four regions", view: "regions", metric: "heat",
              caption: "A breakdown of the four main EU regions tracked in the data. Each map highlights one region's cities, sized by population." },
            { title: "Where the heat is", view: "map", metric: "heat",
              caption: "Excess heat by city. Southern countries like Italy, Spain and Greece show a large increase. Hover over major cities like Rome, Naples and Madrid to see that the death rate is increasing as well." },
            { title: "Regions by age group", view: "regionbars", metric: "heat",
              caption: "Death rates are naturally higher for older age groups, but excess heat averages in the Southern and Western regions show consistent heat rise that could be contributing to mortality. Heat can also be deadly for workers aged 45 to 64, just before typical retirement age." },
            { title: "The hottest cities", view: "topcities", metric: "heat",
              caption: "Breaking down estimated excess heat for major cities, Milan, Rome, Naples and Athens lead. These cities already experience excess heat and are projected to see a continued increase." },
            { title: "Age groups at risk", view: "grid", metric: "heat",
              caption: "Across the most affected cities, older age groups stand to suffer the most health risk as temperatures rise. Milan and Rome appear again, so these areas need better heat awareness and better care for older residents." },
            { title: "The cold side", view: "grid", metric: "cold",
              caption: "Excess cold was recorded too, and it shifts which places are affected: London and Paris see high cold-related mortality. Milan appears at both extremes, a serious concern since its population faces temperature-related risk in every season." },
          ],
        },
        { type: "tableau", label: "Tableau Public", url: "" }, // paste your Tableau Public link here
        { type: "excel", label: "Excel workbook", file: "files/Capstone_Excel.xlsx" },
        { type: "notebook", label: "Python notebook", file: "files/Capstone.ipynb" },
        {
          type: "text",
          label: "Documentation",
          pdf: "files/Capstone_Documentation.pdf",
          text: `## Problem
Average heat indexes are rising across Europe, contributing to a growing number of heat-related health issues. Extended periods of extreme heat can lead to dehydration, heat exhaustion and other stress, which highlights the need for adaptation strategies and improved public health.

## Goal
Identify the populations most affected by heat exposure in the EU, focusing on:
- Children
- The elderly
- Those with pre-existing conditions (chronic illness, respiratory issues, etc.)

## Success metrics
Look at a minimum of 10 countries with populations over 1 million to find the regions most impacted, and develop a threshold to flag regions, for instance when a certain number of people are being hospitalized.

## Risks
Population and heat records. Some smaller countries may not have enough historical data to show strongly that heat is rising in their regions.

## Audience
Policymakers, who can direct funds to health institutions to prepare for climate-related health issues, and the public, who need to understand how these changes affect health so they can influence who is elected and how their tax money is spent.

## Tools
- Excel: data cleaning and organization
- Python: data cleaning and visualization
- Tableau: visualizations and storytelling

## Approach
Review the main dataset and supplement it with other research and data to test the hypothesis that rising temperatures are increasing mortality and health issues in Europe.

## Strengths and weaknesses
The main weakness is the limited scope of the dataset: it covers Europe only, so it does not give a global picture of how temperature affects health.

## Recommendation
Governments and scientists working on climate change and heat should focus on southern Europe. In Italy, Spain and Greece, rising temperatures could shrink workforces over time through excess deaths, hurting economies and communities. It is also an opportunity to invest in green solutions that create jobs and prepare for future climate crises.

## Sources
- [Projection of temperature-related mortality in 854 European cities (Zenodo)](https://zenodo.org/records/14004322)
- [Data visualized: EHM Lab projection map](https://ehm-lab.shinyapps.io/vistemphip/)
- [Article: Nature Medicine](https://www.nature.com/articles/s41591-024-03452-2)
- [Research: LSHTM EHM Lab](https://www.lshtm.ac.uk/research/centres-projects-groups/ehm-lab#research)`,
        },
      ],
      downloads: [
        { label: "Tableau workbook (.twbx)", file: "files/Capstone.twbx" },
        { label: "Excel workbook (.xlsx)", file: "files/Capstone_Excel.xlsx" },
        { label: "Jupyter notebook (.ipynb)", file: "files/Capstone.ipynb" },
        { label: "Documentation (.pdf)", file: "files/Capstone_Documentation.pdf" },
      ],
    },

    /* ---- Copy this block to add another project ----
    {
      id: "my-next-project",
      title: "Project title",
      kicker: "Excel project",
      summary: "One or two sentences about the question and what you found.",
      tools: ["Excel"],
      stats: [ { value: "12k", label: "rows analysed" } ],
      finding: "The main takeaway in one sentence.",
      sections: [
        { type: "excel", label: "Workbook", file: "files/My_Workbook.xlsx" },
      ],
      downloads: [ { label: "Workbook (.xlsx)", file: "files/My_Workbook.xlsx" } ],
    },
    ------------------------------------------------ */
  ],
};
