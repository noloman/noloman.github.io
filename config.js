window.PorfolioConfig = {
  name: "Manuel Lorenzo Parejo",
  jobTitle: "Software engineer",
  jobDescription: "Spring Boot & Java | Backend systems | Android & Kotlin",
  skills: [
    {
      name: "Spring Boot & Java",
      area: "backend",
      description:
        "Backend expertise in Java and Spring Boot for building REST APIs, integrating databases and messaging systems, implementing security measures, and improving service reliability and performance.",
    },
    {
      name: "Golang",
      area: "backend",
      description:
        "Working knowledge of Go programming language for building backend services, with experience in developing RESTful APIs and understanding of basic concurrent programming concepts.",
    },
    {
      name: "Android & Kotlin",
      area: "mobile",
      description:
        "Expert in Android development with Kotlin, leveraging Material Design, Jetpack libraries, and modern architecture patterns. Proficient in Coroutines, Flow, and Kotlin Multiplatform, with strong focus on MVVM and Clean Architecture principles.",
    },
    {
      name: "iOS & Swift",
      area: "mobile",
      description:
        "Skilled iOS developer focused on SwiftUI framework for building modern iOS applications. Experienced in Swift programming with understanding of iOS app lifecycle, design patterns, and best practices for creating efficient mobile applications.",
    },
  ],
  backendWorks: [
    {
      name: "GitHub Activity Stream",
      type: "Java",
      link: "https://github.com/noloman/github-activity-stream",
      description:
        "Java backend project for processing GitHub activity data, useful for demonstrating API integration, data ingestion, and service-oriented backend work.",
    },
    {
      name: "Spring Boot React Blog",
      type: "Spring Boot · React",
      link: "https://github.com/noloman/spring-boot-react-blog",
      description:
        "Spring Boot and React application with a Java backend, API surface, and frontend client, showing end-to-end product implementation around a backend service.",
    },
    {
      name: "Private remote-jobs platform backend",
      type: "Spring · Backend",
      link: null,
      description:
        "Private backend work around remote-job ingestion, search, saved jobs, and app-facing APIs supporting the Anywhere Roles and Remoti product family.",
    },
    {
      name: "LogLens",
      type: "Cloud-native",
      link: "https://github.com/noloman/log-lens",
      description:
        "Cloud-native backend project for log intelligence, focused on service design, data processing, and backend architecture.",
    },
    {
      name: "Orders Aggregation API",
      type: "Java · API",
      link: "https://github.com/noloman/OrdersAggregationAPI",
      description:
        "Java API project centered on aggregating order data and exposing backend endpoints with clear service boundaries.",
    },
  ],
  works: [
    {
      name: "Keysi",
      type: "macOS",
      link: "https://keysi.io",
      description:
        "A macOS menu-bar utility that shows the keyboard shortcuts of whatever app you're using. Hold ⌘ for a glance at every shortcut grouped by menu, click any row to run it, search when you need one fast, and add custom cheat sheets for apps like Vim and tmux.",
    },
    {
      name: "Agentic AI, zero to job-ready",
      type: "Course",
      link: "https://agentic-ai.nulltwenty.com/",
      description:
        "A course and a 427-page book for developers on building AI agents by writing the loop yourself, then adding tools, memory, retrieval, evals, security and a shipped capstone. Examples use the Claude API in Python. Early access at $29; chapters 00\u201302 are free to read.",
    },
    {
      name: "Kotlin Multiplatform: from zero to production",
      type: "Course",
      link: "https://manulorenzo.gumroad.com/l/bvawll/KMPLAUNCH",
      description:
        "A course for Android developers on taking one Kotlin code base to a real Android app and a real iOS app, then shipping both and keeping them healthy. You build Peek, a Hacker News reader for Android, iOS and desktop, with a tested solution for every module. 18 modules and 4 appendices as a 269-page PDF, an EPUB and an offline web version, with deep chapters on Swift interop, releasing to both stores and production habits. Launch price $29 instead of $39 for the first 100 buyers until 31 January, with code KMPLAUNCH applied automatically.",
    },
    {
      name: "Anywhere Roles",
      ownBackend: true,
      link: "https://anywhereroles.com",
      description:
        "A web app for finding remote work opportunities. Browse remote job listings, filter by role and category, save interesting positions, and apply directly from the browser.",
    },
    {
      name: "Quickspan",
      image: "quickspan/shot-quick-add.webp",
      imageAlt: "Quickspan quick add turning \u201cGym every Mon and Thu at 7pm\u201d into a repeating event",
      summary: "A private calendar for Android and Windows that you type into (or speak, on Android), beside your Google and Outlook calendars (and iCloud on Windows). No account, no ads, no tracking. Live: Android 0.5.6, Windows 1.0.5.",
      type: "Android & Windows",
      link: "https://quickspan.app",
      description:
        "A private calendar for Android phones, foldables and tablets that you type or speak into: write \u201cGym every Mon and Thu at 7pm\u201d and it becomes an event. It shows the Google, Exchange and other calendars already on your phone, with labels, saved views and up to five reminders per event. Place suggestions for an event\u2019s location come from your own places, plus your phone\u2019s place search if you turn it on. Typed quick add, no account, no ads, no tracking, crash reports only if you say yes, and a one-time Pro purchase. Version 0.5.6 is live on Google Play. The Windows app (Compose Multiplatform, on the Microsoft Store) brings the same quick add to the PC: a global hotkey (Ctrl+Shift+Space) adds an event from any app (five free, then part of Pro), it syncs Google, Microsoft 365 / Outlook.com, iCloud and CalDAV calendars, and Pro is a one-time licence key sold on quickspan.app, not in the Store. Version 1.0.5 is live on the Microsoft Store. Since 1.0.4, the NVDA screen reader reads the main parts of the app, with gaps.",
    },
    {
      name: "WOD Tracker",
      image: "wod-tracker/img/ios-timer.webp",
      imageAlt: "WOD Tracker timer screen with EMOM, AMRAP and Tabata presets",
      summary: "A training log for CrossFit and weightlifting: 81 benchmark WODs, interval timers, automatic PRs and watch companions.",
      type: "iOS & Android",
      link: "/wod-tracker/",
      description:
        "A training log for CrossFit, weightlifting, and hybrid athletes. 81 benchmark WODs, EMOM/AMRAP/Tabata timers, automatic personal records, Apple Watch and Wear OS companions, and an AI coach. Kotlin Multiplatform shared logic with native Compose and SwiftUI interfaces.",
    },
    {
      name: "Kuokka \u2014 Hacker News Reader",
      image: "kuokka/assets/shot-stories.png",
      imageAlt: "Kuokka story list showing top Hacker News posts",
      summary: "A Hacker News client with keyword watchlists, on-device summaries, reader mode and offline reading.",
      type: "Android \u00b7 iOS",
      link: "/kuokka/",
      description:
        "A Hacker News client for Android and iOS built from one Kotlin Multiplatform codebase: keyword watchlists, on-device story summaries, reader mode, offline reading and home screen widgets.",
    },
    {
      name: "Stressi",
      image: "stressi/assets/01-body-state-hero.png",
      imageAlt: "Stressi daily Body State score of 64",
      summary: "Turns HRV, sleep and resting heart rate into one daily score, all on device. No account, no cloud.",
      type: "Android & iOS",
      link: "/stressi/",
      description:
        "A stress and recovery app for iPhone and Android built on one Kotlin Multiplatform core. Reads HRV, sleep, resting heart rate and activity from Apple Health or Health Connect, turns them into a single daily Body State score, explains which signal moved it, and suggests a plan for the day. Everything is processed on device, with no account and no cloud sync.",
    },
    {
      name: "Subscribi",
      link: "https://play.google.com/store/apps/details?id=me.manulorenzo.subscribi.android",
      description:
        "A subscription management app to track all your recurring payments in one place. Get payment reminders, spending insights, and cancellation guides with cross-platform sync.",
    },
    {
      name: "AnywhereRoles \u2014 Mobile App",
      image: "anywhereroles/assets/shot-jobs.webp",
      imageAlt: "AnywhereRoles jobs list with search and filters",
      summary: "Native Android and iOS apps on a shared Kotlin Multiplatform core: remote roles scored by fit, plus an application tracker.",
      ownBackend: true,
      type: "Android & iOS",
      link: "/anywhereroles/",
      description:
        "The native mobile side of AnywhereRoles: Jetpack Compose on Android, SwiftUI on iOS, and a shared Kotlin Multiplatform core for data, domain and presentation. Aggregates remote roles from multiple sources, scores how well each one fits, flags stale or duplicate postings, and turns saved jobs into a tracked application pipeline with alerts and a weekly briefing.",
    },
  ],
  contacts: {
    email: "manulorenzop@gmail.com",
    links: [
      {
        name: "GitHub",
        link: "https://github.com/noloman",
      },
      {
        name: "LinkedIn",
        link: "https://linkedin.com/in/manulorenzo",
      },
    ],
  },
};
