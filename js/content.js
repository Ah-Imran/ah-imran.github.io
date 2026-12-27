/* =====================================================================
   ALL LISTS AND CONTACT DETAILS LIVE HERE.
   Change the text, save, refresh. No build step.
   (The hero, About Me text and headings are in index.html.)

   art = a 3D object in assets/3d: player, play, cursor, check, chat, chart, cone,
         image, layers, pack, phone, spark, window
   ===================================================================== */
window.CONTENT = {

  profile: {
    email: "akborhussainimran@gmail.com",
    whatsapp: { label: "+880 18939 05225", url: "https://wa.me/8801893905225" },
    linkedin: { label: "akbor-hussain-imran", url: "https://www.linkedin.com/in/akbor-hussain-imran" },
    formEndpoint: "",   // <- optional: a Formspree/Basin URL. Empty = opens the visitor's email app
    photo: "assets/profile.webp"   // <- cut-out photo with a see-through background
  },

  /* The line that types itself in the hero */
  typed: ["eLearning Developer", "Learning Experience Design", "Interactive Course Production", "SCORM/xAPI Delivery", "Visual & UI/UX Design"],

  whatIDo: [
    { art: "player", title: "eLearning Course Development", about: "Developing online courses with clear structure, engaging layouts, multimedia, and learner-focused presentation." },
    { art: "cursor", title: "Interactive Learning Experiences", about: "Creating interactive slides, knowledge checks, quizzes, custom navigation, and scenario-based learning elements." },
    { art: "pack", title: "SCORM & LMS Solutions", about: "Preparing and testing SCORM/xAPI course packages, with attention to LMS compatibility, tracking, completion, and learner progress." },
    { art: "window", title: "Visual & UI/UX Design", about: "Designing clean visual assets and interfaces that support usability, consistency, and comprehension." }
  ],

  /* The moving strip under About Me */
  focus: ["eLearning development", "Learning experience design", "Interactive course production", "SCORM/xAPI delivery", "Visual design", "AI-assisted content workflows"],

  /* The card deck. The first one starts in the middle. Keep "about" to about 25 words. */
  services: [
    { art: "player", title: "eLearning Course Design &\u00a0Development", about: "Online courses built from your content, scripts, storyboards, and narration, with logical lesson flow and readable layouts." },
    { art: "play", title: "Articulate Storyline 360 Development", about: "Interactive modules with custom slide layouts, triggers, states, navigation, knowledge checks, quizzes, and multimedia." },
    { art: "phone", title: "Articulate Rise 360 Development", about: "Responsive, structured learning content using Rise 360 blocks and interactions, with a smooth learning journey." },
    { art: "layers", title: "Canva-Based Course Design", about: "Scripts and learning materials turned into visually organised course layouts and presentation-style content." },
    { art: "pack", title: "SCORM & xAPI Publishing Support", about: "Course packages prepared and checked for LMS compatibility, completion, score reporting, progress, and resume behaviour." },
    { art: "image", title: "Visual & Multimedia Design", about: "Visuals, illustrations, screen layouts, and multimedia that help explain concepts and keep the course consistent." },
    { art: "spark", title: "AI-Assisted Learning Content", about: "AI tools used to support content and multimedia work, with every output reviewed for clarity and accuracy." }
  ],

  skills: [
    { title: "eLearning & Authoring", items: ["Articulate Storyline 360", "Articulate Rise 360", "Adobe Captivate", "Genially", "Canva"] },
    { title: "Learning Technology", items: ["SCORM", "xAPI", "LMS course delivery", "Course tracking and completion testing"] },
    { title: "Design & Multimedia", items: ["Adobe Creative Cloud", "UI/UX design", "Visual design", "Motion graphics", "Multimedia production"] },
    { title: "AI & Video Tools", items: ["AI-powered content writing", "Synthesia", "HeyGen", "AI-assisted production tools"] }
  ],

  /* Types of work. Each one is shown as a card until it has a real project in the list below. tone: "navy", "blue" or "ice" */
  categories: [
    { title: "Corporate & Workplace Training", art: "cone", tone: "ice", about: "Workplace learning and compliance-related course development, including health and safety topics." },
    { title: "Interactive eLearning Modules", art: "cursor", tone: "blue", about: "Storyline, Rise, and Genially modules with interactions, quizzes, navigation, and learner engagement." },
    { title: "Canva Course Design", art: "layers", tone: "navy", about: "Visually structured courses developed from scripts, audio, or supplied learning content." },
    { title: "SCORM & LMS Projects", art: "chart", tone: "navy", about: "Packaged course delivery with attention to LMS tracking and learner progress." },
    { title: "Visual & UI/UX Design", art: "phone", tone: "blue", about: "Interface layouts, visual assets, and supporting design work." }
  ],

  /* YOUR REAL PROJECTS. Copy one block for each project. "cat" must be a title from the list above.
     about: one or two sentences for the card. more: extra text for the details window (optional).
     computer and phone: screenshots for the cover. Or use image: "assets/my-project.jpg" for one picture.
     points, screens, facts, tools and link are optional. */
  projects: [
    { title: "Effective Techniques for Handling Sales Objections", cat: "Corporate & Workplace Training",
      about: "A four-lesson Rise 360 course that helps sales teams listen to objections, respond with confidence, and keep the conversation moving.",
      more: "Many sales conversations stop at “I’m not interested.” This course treats that moment as a starting point. Learners explore five common objections, find the real concern behind them, and practise their replies in realistic situations.",
      points: ["Follow a customer conversation in a phone chat", "Choose replies in a sales call scenario", "Sort feedback cards and get instant feedback", "Flip, slide, and expand cards to explore each technique"],
      screens: [
        { src: "assets/projects/sales-objections/curiosity.webp", text: "Illustrated technique" },
        { src: "assets/projects/sales-objections/chat.webp", text: "Phone chat" },
        { src: "assets/projects/sales-objections/sorting.webp", text: "Sorting activity" },
        { src: "assets/projects/sales-objections/cards.webp", text: "Flip cards" }
      ],
      facts: ["Four lessons", "two captioned videos", "SCORM 1.2 package"],
      tools: ["Articulate Rise 360", "Mighty"],
      computer: "assets/projects/sales-objections/computer.webp", phone: "assets/projects/sales-objections/phone.webp", tone: "ice" }
  ],

  process: [
    { art: "chat", title: "Understand", about: "Review the learning objectives, source content, audience, and delivery needs." },
    { art: "layers", title: "Structure", about: "Organise the material into a clear storyboard or course flow." },
    { art: "window", title: "Design", about: "Set the visual direction, layouts, and interaction approach." },
    { art: "player", title: "Develop", about: "Build the course with media, narration, and learning interactions." },
    { art: "check", title: "Quality Check", about: "Review accuracy, navigation, timing, and functionality." },
    { art: "pack", title: "Prepare for Delivery", about: "Publish and check the output, including SCORM and LMS needs." }
  ],

  /* The quick replies in the contact chat */
  kinds: ["An eLearning course", "Storyline or Rise", "SCORM and LMS", "Visual design"],

  /* Work history stays hidden until you add entries.
     Work history:  { dates: "2023 to now", title: "Job title", place: "Company", about: "What you did." }
     Client reviews: real reviews, in the clients' own words. To add one:
       { title: "Short title", quote: "What the client said.", highlight: "One sentence from the same review.", name: "Client name", role: "Job title, Company", stars: 5, photo: "assets/client.jpg" }
     role, highlight, stars and photo are optional. With fewer than six reviews the second row shows the highlights;
     from six, each row shows its own full reviews. With none, the section hides itself. */
  roles: [
  ],
  testimonials: [
    { title: "Simply Amazing", quote: "Akbor is simply amazing! The work he did far exceeded my expectations! I’ll definitely be back for more projects.",
      highlight: "The work he did far exceeded my expectations!", name: "Dr. Ngozi I", role: "Talent Development Leader" },
    { title: "Attractive and Engaging", quote: "I would definitely recommend this very polite gentleman. He has created attractive and engaging e-learning using Articulate 360 regarding medication management for me. I look forward to working with him again!",
      highlight: "I look forward to working with him again!", name: "Sharan Giller", role: "Medications Management Consultant" },
    { title: "Such a Great Experience", quote: "This was such a great experience. I'd highly recommend Akbor for Articulate Storyline development. He also delivered ahead of time with some pretty technical requirements. Thank you!",
      highlight: "He also delivered ahead of time with some pretty technical requirements.", name: "Colleen O'Neil, Ed.D.", role: "Education Strategy, Advising, and Design" },
    { title: "An Outstanding Job", quote: "Akbor did an OUTSTANDING job! His deep understanding, swift delivery, and excellent communication made working with him an absolute pleasure. Highly recommend! 🙌",
      highlight: "His deep understanding, swift delivery, and excellent communication made working with him an absolute pleasure.", name: "Phoenix", role: "" }
  ]
};
