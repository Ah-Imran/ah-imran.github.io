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

  /* TYPES OF WORK. Each one is a card in Project Portfolio and opens its own page with up to three courses.
     id: the page address (#work-storyline). label: the second half of the title. scene: the cover picture (about: two lines on the card). tone: "navy", "blue", "ice" or "cobalt".
     action: the text on the preview button.
     To add a course, put a block inside "courses":
       { title: "Course title", about: "A short summary.", computer: "assets/projects/my-course/computer.webp", phone: "assets/projects/my-course/phone.webp", link: "https://..." }
     phone and link are optional. Use image: "assets/projects/my-course.webp" in place of computer for one full picture. */
  sampleSpaces: false, /* true shows empty course spaces, for planning only. A type without a course has no button. */
  types: [
    { id: "saas", title: "SaaS Websites", label: "Web Design", art: "layers", scene: "assets/covers/saas.webp", tone: "cobalt", action: "Open Live Demo",
      about: "Three one-page concept websites, each with its own logo, colours, illustrations, and animation.",
      courses: [
        { title: "Flockwork Shift Planning",
          about: "A concept website for planning shifts in cafés and shops. Staff are birds on telephone wires, one wire for each day. Click a bird and it flies off, then another comes in to cover the shift.",
          link: "https://ah-imran.github.io/projects/flockwork/", image: "assets/projects/saas/flockwork.webp" },
        { title: "Undertow Customer Retention",
          about: "A concept website for spotting customers who are drifting away. As you scroll, the page sinks from a sunrise sky to the seabed, past a shoal of fish, an octopus, and a whale.",
          link: "https://ah-imran.github.io/projects/undertow/", image: "assets/projects/saas/undertow.webp" },
        { title: "Cubby Stock Control",
          about: "A concept website for stock control in small shops. It opens on a live 3D wall of shelves. Click an item to sell it, and the count drops until the shelf is filled again.",
          link: "https://ah-imran.github.io/projects/cubby/", image: "assets/projects/saas/cubby.webp" }
      ] },
    { id: "storyline", title: "Articulate Storyline", label: "Interactive Learning", art: "player", scene: "assets/covers/storyline.webp", tone: "ice", action: "Preview Course",
      about: "Learners answer questions, make choices, and get feedback at every step, with custom quizzes, triggers, and SCORM tracking.",
      courses: [] },
    { id: "rise", title: "Articulate Rise", label: "Microlearning", art: "phone", scene: "assets/covers/rise.webp", tone: "blue", action: "Preview Course",
      about: "Short lessons that teach one skill at a time, with flip cards, sorting, and quizzes.",
      courses: [
        { title: "Effective Techniques for Handling Sales Objections",
          about: "Many sales conversations stop at “I’m not interested.” In four short lessons, learners explore common objections, find the real concern behind them, and practise their replies in a sales call scenario.",
          link: "https://ah-imran.github.io/courses/sales-objections/",
          computer: "assets/projects/sales-objections/computer.webp", phone: "assets/projects/sales-objections/phone.webp", tone: "ice" }
      ] },
    { id: "instructor", title: "Instructor Course", label: "Practical Demonstration", art: "chat", scene: "assets/covers/instructor.webp", tone: "navy", action: "Preview Course",
      about: "The instructor shows each step first, then learners practise the skill themselves.",
      courses: [] },
    { id: "video", title: "Video Course", label: "Narrated Lessons", art: "play", scene: "assets/covers/video.webp", tone: "ice", action: "Watch Video",
      about: "Course scripts turned into narrated videos, with clear slides, captions, and voiceover.",
      courses: [] },
    { id: "design", title: "Visual & UI/UX Design", label: "Course Visuals", art: "window", scene: "assets/covers/design.webp", tone: "navy", action: "View Design",
      about: "Clean layouts, illustrations, and interfaces that make each screen easy to follow.",
      courses: [
        { title: "Upwit Learning Dashboard",
          about: "A concept LMS dashboard. Learners choose how much time they have, and it plans what to study next from deadlines, quiz results, and course order. It works on a computer, a tablet, or a phone, in light and dark themes.",
          link: "https://ah-imran.github.io/projects/upwit/", action: "Open Live Demo",
          computer: "assets/projects/upwit/computer.webp", phone: "assets/projects/upwit/phone.webp", tone: "ice" },
        { title: "Upwit Logo & Design System",
          about: "The brand behind the dashboard. The custom logo turns the letter U into a learner with a raised hand, and the design system covers colours, type, icons, components, and layouts.",
          link: "https://ah-imran.github.io/projects/upwit/brand.html",
          image: "assets/projects/upwit/brand.webp" }
      ] }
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
