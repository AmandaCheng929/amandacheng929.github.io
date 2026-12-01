/* =========================================================
   EDIT THIS FILE to change your site's content.
   You never need to touch the HTML to add a project:
   copy one project block below, change the text, and
   drop your images into assets/img/.

   Anything in [square brackets] is a placeholder for you
   to fill in or delete before the site goes live.
   ========================================================= */

   const SITE = {
    name: "AMANDA CHENG",
    statement:
      "I design interactive interfaces that bridge people and digital systems with stronger understanding and more intuitive interactions. I built around the individual rather than an assumed typical user.",
    intro:
      "I'm a senior at Wellesley College, double majoring in Media Arts and Sciences and Biology, and applying to PhD programs in human-robot interaction and human-computer interaction. I keep asking the same question: what kind of experience are we creating for the person on the other side?",
    email: "ac153@wellesley.edu",
    cv: "assets/CV_AmandaC.pdf",
    links: [
      { label: "GitHub", url: "" }, // [add your GitHub URL]
      { label: "LinkedIn", url: "" }, // [add your LinkedIn URL]
      { label: "Google Scholar", url: "" } // leave url empty to hide a link
    ],
    photo: "assets/img/linkedin_style.JPG",
    about: [
      "Robots are getting better at everyday tasks, but working with them still asks a lot of people: precise commands, rigid controls, and constant watching for mistakes. I study the two-way gap behind that effort. How can robots understand what people intend from the cues they already give, and how can robots show what they're about to do clearly enough that people stay in control? Because people differ in how they speak, move, and think, I design for variation, not averages.",
      "My college has no robotics lab, so I built my own path. I cross-registered at MIT and took every course and research position I could find, learning each new tool as the project demanded. I've studied how novice programmers talk to AI tools, run a brain-computer interface study at the MIT Media Lab, built tangible interfaces with Arduino, made games in Unity and VR, and built an AR interface for supervising robots at MIT's CLEAR Lab. Each medium asks something different of people, and I combine them to see a problem from several sides before going deep.",
      "Whatever the medium, I test ideas with the people who will use them, through pilot studies, controlled experiments, and playtests. My art follows the same habit of close observation: painting a campus map in four styles or rebuilding my childhood bedroom from memory showed me how form, scale, and style change what people notice and feel."
    ],
    interests: [
      "Robots that understand human intent from language, context, and natural cues",
      "Making robot actions and plans legible to people",
      "Reducing the mental and physical effort interaction demands",
      "Personalized interaction for diverse users, including people with limited mobility",
      "Tangible, embodied, and mixed reality interfaces"
    ],
    skills: {
      "Research methods": [
        "User study design",
        "Pilot testing and iteration",
        "Within-subjects experiments",
        "Workload measures (NASA-TLX)",
        "Statistical analysis",
        "Playtesting"
      ],
      "Code and tools": [
        "Python (pandas, PyTorch)",
        "Unity / C#",
        "JavaScript",
        "SQL",
        "Streamlit",
        "Git"
      ],
      "Making": [
        "Arduino and hardware prototyping",
        "Blender 3D modeling",
        "Architectural modeling"
      ],
      "Art": [
        "Acrylic and colored pencil",
        "Comic and scientific illustration",
        "Frame-by-frame animation (Procreate)"
      ]
    }
  };
  
  /* ---------------------------------------------------------
     PROJECTS
     Order here = order on the home page. Research and
     HRI/HCI work comes first, then games and interaction
     design, then art and storytelling.
  
     Filter categories used on this site:
       "Research"                research projects with user studies
       "Human-robot interaction"
       "Interaction design"      interfaces people use directly
       "Games & XR"              games, VR, and immersive work
       "Physical prototypes"     things built by hand or with hardware
       "Web & data"              websites and data visualization
       "Art & storytelling"      illustration, animation, books
  
     Fields:
     id          short unique name, no spaces (used in the URL)
     title       project name
     question    the question the project explored (shown big)
     year        e.g. "2025"
     categories  used for the filter buttons on the home page
     cover       image for the home grid (landscape, ~1200x800)
     summary     one or two sentences
     role, timeline, team, tools
     links       optional: demo, video, repo, paper
     video       optional: a YouTube *embed* URL
                 (https://www.youtube.com/embed/VIDEO_ID)
     sections    the case study, each with paragraphs and images.
                 A section whose heading is listed in
                 GALLERY_HEADINGS (near the end of this file)
                 shows its images as a two-per-row gallery.
     --------------------------------------------------------- */
  
  const PROJECTS = [
    {
      id: "ar-robot-supervision",
      title: "ALERT: An AR interface for better supervision of robot learning",
      question:
        "How much does a person need to know about a robot's decisions to step in at the right moment, without being overwhelmed?",
      year: "In progress",
      categories: ["Research", "Human-robot interaction", "Interaction design"],
      cover: "assets/img/clear_cover.jpg",
      showCover: true,
      summary:
        "An AR interface, used in our user studies, that shows people when a robot is likely to fail and what it plans to do next, while they juggle another task.",
      role: "Co-lead researcher; sole developer of the interface",
      timeline: "May, 2026 - present",
      team: "3 student researchers, advised by Prof. Andreea Bobu (MIT CLEAR Lab)",
      tools: ["Unity", "AR", "Python", "Robot arm", "User studies", "NASA-TLX"],
      links: [
        { label: "Watch the demo", url: "" } // [add a video if you have one]
        // Paper: to be submitted to RSS 2027. Add a link once it is public.
      ],
      video: "",
      sections: [
        {
          heading: "Context",
          paragraphs: [
            "Robots running learned policies can do more every year, but they still make mistakes, and the people supervising them often can't tell what's coming until it happens. Our project explored how to lower the mental and physical effort of supervising robots: deciding when a person should step in, and how the robot should communicate.",
            "Our team trained a detector that predicts failures from the robot policy's internal states, so the robot can pause and ask for help only when needed. I led the other half of the problem: designing how that information reaches the person."
          ]
        },
        {
          heading: "Process",
          paragraphs: [
            "I built the full interface in Unity. The primary task lets a person see the detector's decisions, preview the robot's upcoming actions, replay past actions, and interact with the robot. A secondary task runs alongside it to measure how much mental capacity the person has left, imitating a real setting where an operator is doing other work or monitoring several robots at once.",
            "I tried several designs and refined them over four rounds of pilot studies. The hardest decisions were about restraint: every extra piece of information could help someone understand the robot, but it could also overload them. [Add one specific design change a pilot study led you to make.]"
          ],
          images: [
            { src: "assets/img/ar-1.jpg", caption: "[The primary task view: warnings and previews of upcoming robot actions.]" },
            { src: "assets/img/ar-2.jpg", caption: "[The secondary task used to measure cognitive load.]" },
            { src: "assets/img/ar-3.jpg", caption: "[An early design next to the final version.]" }
          ]
        },
        {
          heading: "Progress",
          paragraphs: [
            "[Add notes on your iterative prototypes, UI wireframes, or pilot testing milestones.]"
          ],
          images: [
            { src: "assets/img/ar-progress-1.jpg", caption: "[Early AR UI layout or pilot testing setup.]" }
          ]
        },
        {
          heading: "Outcome",
          paragraphs: [
            "We ran a 12-participant study comparing our system against three baselines: full teleoperation, expert intervention, and the failure detector without the AR display. [Add your key result in one or two sentences, with numbers if you can share them.]"
          ]
        },
        {
          heading: "Reflection",
          paragraphs: [
            "Better information helped, but supervision still asked a lot of people. The robot could tell people more about itself, yet it still understood almost nothing about them. That gap, between what robots show and what they can read from the people around them, is what I want to study in graduate school."
          ]
        }
      ]
    },
  
    {
      id: "tangible-task-tokens",
      title: "Planaball: A tangible task reminder",
      question: "What if a to-do list could capture how a task feels, not just when it's due?",
      year: "2026",
      categories: ["Interaction design", "Physical prototypes"],
      cover: "assets/img/TUI_whole.png",
      showCover: true,
      summary:
        "A desk-sized reminder where each task is represented by a visual token that rises as its start time approaches and a physical token that rolls out that reliefs your stress.",
      role: "Hardware and software lead; project manager",
      timeline: "Feb - Apr, 2026",
      team: "Team of 3",
      tools: ["Arduino", "Sensors and motors", "Physical fabrication"],
      links: [
        { label: "See website", url: "https://na-nan-ya.github.io/cs320-project-website-src/" }
      ],
      video: "",
      sections: [
        {
          heading: "Context",
          paragraphs: [
            "Digital to-do lists flatten every task into the same rectangle on a screen. But tasks feel different. Some feel warm, some stressful, some soft, some bouncy. We wanted a reminder that could hold those abstract feelings in a physical form.",
            "We prototyped several designs and formats before reaching the final one. I got the main Arduino system working, wrote most of the code, worked through the engineering problems to get the hardware running, sourced parts within a tight budget, assembled the physical pieces, and managed our timeline."
          ],

        },
        {
          heading: "Outcome",
          paragraphs: [
            "Each transparent column holds one task. To set one, you write the task on the column, set its start time, and choose a ball whose material captures how the task feels. Fifteen minutes before the start time, a token begins rising up the column. When it reaches the top, a door opens and the ball rolls out for you to hold and fiddle with while you work, part reminder and part stress ball.",
            "We presented a fully working prototype to the department. Watching the first ball roll out in front of an audience, I saw how much more powerfully people respond to something they can hold than to anything on a screen. This project made me want to work with machines that act in the physical world. It also taught me that a good interface can carry meaning beyond its function: the ball reminds you to start, but it also gives you something to hold onto."
          ],
          images: [
            { src: "assets/img/TUI_whole.png", caption: "Fully functioning prototype with interactive interface", width: "60%" },
            
            { src: "assets/img/TUI_video.mp4", caption: "A visual token rising up its column and the physical token rolling out" },
          ]
          
        },
        {
          heading: "Process",
          paragraphs: [

          ],
          images: [
            { src: "assets/img/TUI_evolution.png", caption: "Several versions of the project I sketched out as we improved the design" },
            { src: "assets/img/TUI_timelapse.MP4", caption: "Arduino process." },
          ]
        },
      ]
    },
    {
      id: "tabletop-makerspace",
      title: "Proto-Playground: An imagined makerspace for the tabletop gaming community",
      question: "How do you go from \"anything could help\" to the one thing a community actually needs?",
      year: "2025",
      categories: ["Research", "Spatial design", "Physical prototypes"],
      cover: "assets/img/maker_walkthrough.mp4",
      showCover: "logo",
      logo: "assets/img/maker_each/6.png",
      summary:
        "A semester-long, human-centered design project at Olin College of Engineering. Through interviews with tabletop gamers, our team designed a makerspace built around their needs, and presented it as a foam model, an explorable Minecraft world, and a deck of workshop cards.",
      role: "Researcher and designer; lead on the physical model",
      timeline: "Jan - May, 2025 @ Olin College of Engineering",
      team: "Team of 5",
      tools: ["Literature review", "User interviews", "Personas", "Storyboarding", "Foam modeling", "Minecraft"],
      links: [],
      video: "",
      sections: [
        {
          heading: "Context",
          paragraphs: [
            "Tactile games, like board games, tabletop role-playing games such as Dungeons & Dragons, and card games, depend on physical things: pieces, maps, cards, and a table to gather around. Our team set out to understand the needs of the people who make and play these games, and to design a product that would meet them.",
            "We started with no product in mind. The challenge was to let the people we were designing for lead us to it."
          ]
        },
        {
          heading: "Outcome",
          paragraphs: [
            "We presented the makerspace in three mediums, each showing something the others couldn't. I led the physical model, built from foam, which shows the building's form and how its spaces fit together. An interactive Minecraft model let people walk through the space themselves, and a set of workshop cards showed the activities the makerspace would host."
          ],
          images: [
            { src: "assets/img/maker_model.png", caption: "The foam model of the makerspace, color-coded based on which personas are envisioned to ocupy the space" },
            { src: "assets/img/maker_walkthrough.mp4", caption: "Walking through the Minecraft model." },
          ]
        },
        {
          heading: "Process",
          paragraphs: [
            "We began with literature research, then reached out to tabletop gamers, both players and game creators, and interviewed ten of them, virtually and in person. From those conversations, we built personas representing the kinds of people we were designing for.",
            "We developed several product ideas and pitched them back to the people we had interviewed in the form of cards.",
            "After multiple rounds of interviews and feedback, we chose to design a makerspace for tabletop gamers. Its space layout, features, location, and equipment all came from what our interviewees told us. We made storyboards showing how each persona would use the makerspace and benefit from it.",
          ],
          slideshow: {
            seconds: 3,
            width: 400,
            images: [
              { src: "assets/img/maker_each/6.png",     caption: "A makerspace, the idea we ended up using." },
              { src: "assets/img/maker_each/3.png",     caption: "Device and program to help track user engagement in playtest" },
              { src: "assets/img/maker_each/4.png",     caption: "A portal for designers with game ideas to find makers." },
              { src: "assets/img/maker_each/9.png",     caption: "Nanobots that can shapeshift according to brain signals to help with physical game making" },
              { src: "assets/img/maker_each/5.png",     caption: "Organizer for game makers." },
              { src: "assets/img/maker_each/2.png",     caption: "A program that simulates playtesting when some rules are slightly changed, helping with rule setting" },
              { src: "assets/img/maker_each/7.png",     caption: "Virtual playtesting portal that captures multiple aspects of playtesting" },
              { src: "assets/img/maker_each/1.png",     caption: "Deck of cards and tabletop tiles that are interactive" },
              { src: "assets/img/maker_each/8.png",     caption: "Help game designers find early community before actuation stage." },
            ]
          },
          images: [
            { src: "assets/img/maker_persona.png", caption: "Personas built from our interviews, along with posters analyzing their needs." },
            { src: "assets/img/maker_story.png", caption: "A storyboard of one persona using the makerspace." }
          ],
        },

        {
          heading: "Reflection",
          paragraphs: [
            "This was one of my first experiences narrowing a design down from a very broad range of possibilities to one that served a specific group of people. Talking with people directly, pitching ideas to them, and building prototypes taught me to treat their feedback as the guide, while weighing what would be realistic to build in the real world. I now start every research project the same way: by asking the people involved what they actually need."
          ]
        }
      ]
    },

    {
      id: "mind-vr",
      title: "Neuro-Labyrinth: a VR experience into the mind",
      question:
        "Can virtual spaces organically evoke the natural emotions and thoughts that flashes through our minds everyday?",
      year: "2026",
      categories: ["Games & XR", "Interaction design", "Spatial design"],
      cover: "assets/img/emotions_cover.mp4",
      showCover: "logo",
      logo: "assets/img/emotions_logo.png",
      summary:
        "A VR game set in a brain-shaped world, with rooms that evoke less familiar emotions and spaces where players can safely act out intrusive thoughts.",
      role: "Co-designer and developer (equal partnership)",
      timeline: "March - May, 2026",
      team: "Team of 2",
      tools: ["Unity", "VR", "Blender"],
      links: [
        { label: "Watch a walkthrough", url: "" } 
      ],
      video: "",
      sections: [
        {
          heading: "Context",
          paragraphs: [
            "Games and films tend to show the same few emotions in familiar ways. We wanted to use VR's immersion to evoke emotions that are less often portrayed, and to give players a space to satisfy the harmless intrusive thoughts everyone has but rarely acts on."
          ]
        },
        {
          heading: "Outcome",
          paragraphs: [
            "The world's floor plan is shaped like a brain. One side holds five emotion rooms: nostalgia, melancholy, greed, curiosity, and creativity, each designed to evoke its emotion without stereotypes. The other side holds intrusive thoughts: breaking something in a silent museum, jumping on a meeting table, running into a flock of feeding ducks, and throwing ringing alarm clocks out of earshot.",
            "We presented the game at the department showcase."
          ],
          images: [
            { src: "assets/img/emotions_emotionsplaythrough.mp4", caption: "Emotions room for NOSTALGIA, CREATIVITY and GREED" },
            { src: "assets/img/emotions_intrusive.mp4", caption: "Intrusive thought rooms for smashing alarm clocks and jumping on meeting tables." },
            { src: "assets/img/emotions_tutorialui.png", caption: "Tutorial UI for using controllers."},
            { src: "assets/img/emotions_map.png", caption: "Map with live location to help orient the player."},
            
            
          ]
        },
        {
          heading: "Progress",
          paragraphs: [
            "My teammate and I shared the work equally. I scoped the project with my teammate to keep it achievable, designed the UI and interactions, built 3D assets in Blender, and created visuals and decorations through rounds of prototyping."
          ],
          images: [
            { src: "assets/img/emotions_floorplan.PNG", caption: "Early concept sketches." },
            { src: "assets/img/emotion_graybox.png", caption: "Grayboxing of scene." },
            { src: "assets/img/emotion_earlynost.png", caption: "Early experimentation with nostalgia." },
            { src: "assets/img/emotions_hand.jpg", caption: "3D hand made with Blender with movement animations." },
          ]
        },
      ]
    },
  
    {
      id: "subway-time-loop",
      title: "The Yellow Line: A subway mystery game about trauma and memories",
      question:
        "Can an interactive mystery game capture the agony of reliving a traumatic memory until you finally make peace with it?",
      year: "In progress",
      categories: ["Games & XR", "Interaction design"],
      cover: "assets/img/subway_cover.png",
      showCover: true,
      summary:
        "A narrative mystery game set in a single subway car, where the player repeatedly relives the 30 minutes before their partner's death, gathering clues until they understand what happened.",
      role: "Developer and 3D artist",
      timeline: "Sept, 2026 - Present",
      team: "Team of 3",
      tools: ["Unity", "C#", "Blender"],
      links: [],
      video: "",
      sections: [
        {
          heading: "Context",
          paragraphs: [
            "The idea grew from my love of detective stories and my habit of noticing small details about people and places around me in public. The story became about mental health: how much the people around us may be carrying without our noticing.",
            "In the game, the player's partner has died on a subway train. Time loops back to 30 minutes before the incident. While time is frozen, the player collects clues from passengers, and each clue unlocks new conversations in real time. The right clues and conversations gradually reveal that the partner had been struggling with severe stress and mental health challenges. The loop mirrors how trauma makes people relive a memory until they can finally resolve it.",
            "The name 'The Yellow Line' refers not only to the train line in which the game takes place, but also alludes to the yellow ribbon as the international symbol of suicide prevention awareness.",
          ]
        },
        {
          heading: "Outcome",
          paragraphs: [
            "This game is still in progress, but here's what we have so far!"
          ],
          images: [
            { src: "assets/img/subway_billboard.mp4", caption: "2D character billboarding in 3D space, to be able to view different sides of the character." },
            { src: "assets/img/subway_clues.mp4", caption: "When time is frozen, you can look for clues on NPCs and log them in your phone." },
            { src: "assets/img/subway_conversation.mp4", caption: "When time is moving, you can talk to NPCs based on the clues you already found. Observe that the time on the phone is changing to indicate time passing." },
            
          ]
        },
        {
          heading: "Progress",
          paragraphs: [
            "We made deliberate scope choices for the player's sake. Instead of a large world full of objects you can't touch, we kept the whole game inside one subway car and packed it with stories and interactions. We wanted every detail a player notices to respond, so the space feels alive rather than frustrating.",
            "I built the train car in Blender and paired a 3D scene with 2D characters, a combination that keeps exploration natural while leaving room for expressive character art. I handled the harder interactions, parallax effects, camera movement that imitates walking, UI design, billboarding of 2D characters, and the data structures that organize clues and conversations."
          ],
          images: [
            { src: "assets/img/subway_graybox.jpeg", caption: "Graybox environment of the train carriage in Unity." },
            { src: "assets/img/subway_macro.png", caption: "Macro organizing sheet for clues and conversations" },
            { src: "assets/img/subway_blender.jpeg", caption: "3D Train carriage door in the making with Blender" },
            { src: "assets/img/subway_para.mp4", caption: "Parallexing and moving lights to create city skyline." },
          ]
        },
      ]
    },
  
    {
      id: "interactive-fridge",
      title: "Shelf Life: An interactive stock-able fridge",
      question: "What makes certain types of interactive freedom valuable in a system?",
      year: "2025",
      categories: ["Interaction design", "Web & data"],
      cover: "assets/img/fridge_cover.png",
      summary:
        "A website coded from scratch in JavaScript where visitors open a fridge, browse groceries and recipes, and stock the shelves however they like.",
      role: "Designer and developer",
      timeline: "Oct - Dec, 2025",
      team: "Solo",
      tools: ["JavaScript", "HTML", "CSS"],
      links: [
        { label: "Try it", url: "https://cs.wellesley.edu/~ac153/cs307/final/main.html" }
      ],
      video: "",
      sections: [
        {
          heading: "Context",
          paragraphs: [
            "I wanted to build something small that people could freely play with: open drawers, browse a visual catalog of groceries, check recipes, and fill the fridge in their own way."
          ]
        },
        {
          heading: "Outcome",
          paragraphs: [
            "Real freedom turned out to be hard to code. Users should be able to arrange items in any order, remove them from anywhere, and have objects take up space according to their size. Each of those freedoms required careful logic and repeated playtesting to feel natural.",
            "As with most of my projects, I chose a small scene with many interactions over a large scene with few.",
            "I also experimented with different graphic techniques and interaction methods along the way to mimic the dynamic, and usually chaotic, situations of fridges",
            
          ],
          images: [
            { src: "assets/img/fridge_interface.png", caption: "The open fridge with groceries arranged by a user." }
          ]
        },
        {
          heading: "Progress",
          paragraphs: [
            "[Add details on grid placement logic, asset illustrations, or UI layout iterations.]"
          ],
          images: [
            { src: "assets/img/fridge-progress-1.jpg", caption: "[Early wireframe and grocery item sprites.]" }
          ]
        },
        {
          heading: "Reflection",
          paragraphs: [
            "Freedom and intuitiveness pull against each other. The more choices you give people, the more carefully you have to design for every one of them, the same tension I study in human-robot interaction."
          ]
        }
      ]
    },
  
    {
      id: "childhood-room",
      title: "Scale of Memory: Reconstructing a room I outgrew",
      question: "Why does the same room feel smaller every time I return to it?",
      year: "2025",
      categories: ["Physical prototypes", "Spatial design", "Art & storytelling"],
      cover: "assets/img/room_cover.png",
      showCover: true,
      summary:
        "A reconstruction of my childhood bedroom from memory, through sketches, floor plans, maps, and a foam architectural model.",
      role: "Designer and maker",
      timeline: "Feb - March, 2025",
      team: "Solo",
      tools: ["Perspective sketching", "Floor plans", "Mapping", "Foam modeling"],
      links: [],
      video: "",
      sections: [
        {
          heading: "Context",
          paragraphs: [
            "Every time I go back to my childhood bedroom, it feels smaller, because I've grown bigger. I wanted to explore space as something subjective and relative, shaped by who is standing in it."
          ]
        },
        {
          heading: "Process",
          paragraphs: [
            "I worked from perspective sketches to small prototypes, then to floor plans, maps placing the room within the wider world, and finally a foam architectural model. The proportions shifted as I moved between mediums, and each medium revealed something different. The physical model showed me where the space felt tight or crowded, while the floor plans made me think precisely about the dimensions of the bed and desk."
          ],
          images: [
          ]
        },
        {
          heading: "Progress",
          paragraphs: [
            "[Add notes on measuring proportions from memory or cutting and assembling the foam pieces.]"
          ],
          images: [
            { src: "assets/img/room_sketch.png", caption: "[Perspective sketches from memory.]" },
            { src: "assets/img/room_model.png", caption: "[Floor plans and maps.]" },
            { src: "assets/img/room_whole.jpeg", caption: "[The final foam model.]" }
          ]
        },
        {
          heading: "Reflection",
          paragraphs: [
            "This was one of the first physical prototypes I ever built on purpose, and it changed how I work. Each medium answers different questions, so I now move between sketches, digital models, and physical builds to see a problem from more than one side."
          ]
        }
      ]
    },
  
    {
      id: "campus-memory-cards",
      title: "The Shuffled Campus: A map in four feelings",
      question: "Can a map show how a place feels, not just where things are?",
      year: "2025",
      categories: ["Art & storytelling"],
      cover: "assets/img/map_cover.jpeg",
      summary:
        "A set of 16 painted cards. Their backs piece together into a map of my campus; their fronts show places I hold memories of, in four art styles matched to four feelings.",
      role: "Artist",
      timeline: "Jan - Feb, 2025",
      team: "Solo",
      tools: ["Colored pencil", "Ink stippling", "Comic illustration", "Acrylic"],
      links: [],
      video: "",
      sections: [
        {
          heading: "About the project",
          paragraphs: [
            "I wanted to challenge what a map can be. The backs of the cards form a 4-by-4 map of campus, and each front shows a location that holds a personal memory, laid out like a poker card. Each suit uses a different style for a different emotional effect: messy colored-pencil doodles, black dot work, comic illustration, and acrylic. Academic and social places get different styles, so the way a place is drawn tells you how it feels.",
            "The project taught me how strongly visual style shapes what people feel and notice, which is the same question I ask when designing what an interface shows."
          ],
          images: [
            { src: "assets/img/map_whole_back.jpeg", caption: "The backs assembled into the campus map." },
            { src: "assets/img/map_whole_front.jpeg", caption: "The front composes of stylized places that hold personal memories." }
          ]
        },
        {
          heading: "Progress",
          paragraphs: [
            ""
          ],
          images: [
            { src: "assets/img/map_detail_style.jpeg", caption: "Experimenting with dotted art to capture the preciseness of academic locations" },
            { src: "assets/img/map_detail_emotions.jpeg", caption: "Using messy doodles to capture corners of alone time" }
          ]
        }
      ]
    },
    {
      id: "cliff-house",
      title: "Gecho: A house that nests in the cliffs",
      question: "What if a home grew softer and more private with every floor you descended?",
      year: "2025",
      categories: ["Spatial design"],
      cover: "assets/img/building_cover.png",
      showCover: true,
      summary:
        "A conceptual design for a portable, three-floor house that fits into cracks in seaside cliffs, where each floor down is more private and softer than the one above.",
      role: "Designer",
      timeline: "Feb - Apr, 2025",
      team: "Solo",
      tools: ["Architectural diagrams", "Floor plans", "Furniture design", "Visual design plan"],
      links: [],
      video: "",
      sections: [
        {
          heading: "Context",
          paragraphs: [
            "Mobile housing usually means a box on wheels that looks the same wherever it parks. I wanted to challenge that idea with a home that can move, but fits each new place it lands in instead of ignoring it: a house that slots into cracks in the cliffs along the sea.",
            "I also wanted the building to match how personal each space is to its form. The more private a room, the more its shapes and materials should reflect the person living in it, and the closer they should follow natural lines."
          ]
        },
        {
          heading: "Process",
          paragraphs: [
            "You enter the house from the top, at the edge of the cliff, and descend through three floors. Each floor down is more private than the one above it, and physically softer.",
            "The first floor is a living room that welcomes guests, with straight-lined furniture in neutral tones. The second floor is the main living space, with colorful furniture and rounded curves. The third floor is a hideout, where everything is soft: string beds, drapes, and furniture you can sink into.",
            "Because no two cracks in a cliff are the same, I designed walls and floors that extend out on either side or tuck in, so the house can align with the rock and nest securely in any crack while making the most of the usable space. I also included features that reduce harm to the environment around it: skylights that bring in natural light to save energy, and bird-safe window decals to prevent bird strikes.",
            "The final piece is a visual design plan that combines diagrams with written explanations."
          ],
          images: [
            { src: "assets/img/building_floors.png", caption: "Section view: entering from the top and descending through three floors." },
            { src: "assets/img/building_extend.png", caption: "Diagrams of walls and floors extending and retracting to fit the cliff." },
            { src: "assets/img/building_bio.png", caption: "Environmentally friendly designs" }
          ]
        },
        {
          heading: "Progress",
          paragraphs: [
            "Most of the process was experimentation. I tried many forms of furniture and floor plans, and studied unusual architectural designs to see how far a building could bend to its site."
          ],
          images: [
            { src: "assets/img/building_pers.png", caption: "Experimenting with perspective for better visual display" },
            { src: "assets/img/cliff-progress-2.jpg", caption: "[Early floor plan variations.]" }
          ]
        },
        {
          heading: "Reflection",
          paragraphs: [
            "Designing this house meant reversing the usual relationship: instead of the land being leveled to fit the building, the building adjusts to fit the land. I keep returning to that idea in my research, where I want the system to adapt to the person, not the person to the system."
          ]
        }
      ]
    },
    {
      id: "chinese-character-animation",
      title: "Characters that come alive",
      question: "Can animation help anyone, whether or not they read Chinese, see the pictures inside common characters?",
      year: "In progress",
      categories: ["Art & storytelling"],
      cover: "assets/img/anim_cover.mp4",
      logo: "assets/img/anim_logo.png",
      showCover: "logo",
      summary:
        "A frame-by-frame animation that reveals the pictographic origins of common Chinese characters, timed to music and sound effects.",
      role: "Animator",
      timeline: "Feb, 2026 - Present",
      team: "Solo",
      tools: ["Procreate", "Frame-by-frame animation", "Sound design"],
      sections: [
        {
          heading: "Context",
          paragraphs: [
            "This was a rather open ended project. There were no requirements for the format, the length, the topic, etc. Therefore, I went for a topic that I've always wanted to showcase for others.",
            "The Chinese written language is quite distinct from most common languages in the modern world. They evolved from pictures. I wanted to share that quality in a way that's intuitive for any audience, with or without a background in the language. Animation lets a character transform from image to symbol in front of the viewer, which a still image can't do.",
            "I developed a distinct art style for the piece and experimented with aligning motion to music and sound effects, so the visuals and sound reinforce each other."
          ],
        },
        {
          heading: "Outcome",
          paragraphs: [
            "Here is the full video (still in progress though!). Please turn on the volume :D"
          ],
          images: [
            { src: "assets/img/anim_full.mp4", caption: "Music adpated from 'Playing Gods' by Polyphia" }
          ]
        }
      ]
    },
  
    {
      id: "global-feminism-book",
      title: "The Memories Beneath: A children's book under utopic feminism",
      question: "How do you show values to children through actions instead of lecturing them?",
      year: "2025",
      categories: ["Art & storytelling"],
      cover: "assets/img/children_cover.png",
      summary:
        "An illustrated children's book about a utopian society built on the values of global feminism.",
      role: "Illustrator and co-writer",
      timeline: "Apr - May, 2025",
      team: "Team of 4",
      tools: ["Illustration", "Character design", "Storytelling"],
      links: [],
      video: "",
      sections: [
        {
          heading: "About the project",
          paragraphs: [
            "Our team imagined a society shaped by global feminism together. My teammates drafted the story, and I created all the illustrations and characters and refined the dialogue. Our biggest challenge was conveying abstract values without lecturing: showing them through characters' actions rather than stating them.",
            "We also thought carefully about our audience. We wanted it to feel like a book made for children, not a book made for a class."
          ],
          images: [
            { src: "assets/img/children_cover.png", caption: "[A spread from the book.]" }
          ]
        },
        {
          heading: "Progress",
          paragraphs: [
          ],
          images: [
            { src: "assets/img/children_ideation.png", caption: "Team ideation process", },
            { src: "assets/img/children_storyboard.png", caption: "Early storyboard", },
            { src: "assets/img/children_character.PNG", caption: "Initial character designs", }

          ]
        }
      ]
    },
  
    {
      id: "consumer-culture-guide",
      title: "The Quick and Incomplete Guide to Consumering in 2024 China",
      question: "How should the most useful insider knoweldge *hush hush* be passed on?",
      year: "2024",
      categories: ["Art & storytelling"],
      cover: "assets/img/consumer_each/1.png",
      showCover: true,
      summary:
        "An illustrated booklet that critiques consumer culture in China by presenting itself as a how-to guide.",
      role: "Writer, designer, and illustrator",
      timeline: "Nov - Dec, 2024",
      team: "Solo",
      tools: ["Editorial design", "Illustration", "Surveys"],
      links: [],
      video: "",
      sections: [
        {
          heading: "Context",
          paragraphs: [
            "Instead of writing an essay for project, I designed a booklet that guides readers through the \"best practices\" of fitting into consumer culture, letting the format carry the critique.", 
            "Inspired by 'The Yuppie Handbook: The State-of-the Art Manual for Young Urban Professionals' by Marilee Hartley and Marissa Piesman, I drew on careful observation of everyday behavior, my own experiences, and survey responses, and turned them into visual explanations. I also challenged myself to design every page differently so the booklet never felt repetitive."
          ],
          images: [
            { src: "assets/img/consumer_whole.png", caption: "Thumbnails" }
          ],
          slideshow: {
            seconds: 4,
            width: 500,
            images: [
              { src: "assets/img/consumer_each/1.png",     caption: "Page 1" },
              { src: "assets/img/consumer_each/2.png",     caption: "Page 2" },
              { src: "assets/img/consumer_each/3.png",     caption: "Page 3" },
              { src: "assets/img/consumer_each/4.png",     caption: "Page 4" },
              { src: "assets/img/consumer_each/5.png",     caption: "Page 5" },
              { src: "assets/img/consumer_each/6.png",     caption: "Page 6" },
              { src: "assets/img/consumer_each/7.png",     caption: "Page 7" },
              { src: "assets/img/consumer_each/8.png",     caption: "Page 8" },
              { src: "assets/img/consumer_each/9.png",     caption: "Page 9" },
              { src: "assets/img/consumer_each/10.png",     caption: "Page 10" },
              { src: "assets/img/consumer_each/11.png",     caption: "Page 11" },
              { src: "assets/img/consumer_each/12.png",     caption: "Page 12" },
              { src: "assets/img/consumer_each/13.png",     caption: "Page 13" },
              { src: "assets/img/consumer_each/14.png",     caption: "Page 14" },
              { src: "assets/img/consumer_each/15.png",     caption: "Page 15" },
              { src: "assets/img/consumer_each/16.png",     caption: "Page 16" },
              { src: "assets/img/consumer_each/17.png",     caption: "Page 17" },
            ]
          },
        },
      ]
    },
  
    {
      id: "metamorphosis",
      title: "ME-tamorphosis: For want of a better title",
      question: "How do I find peace with the diverse themes of my identity?",
      year: "2023",
      categories: ["Art & storytelling"],
      cover: "assets/img/meta_whole_extended.jpeg",
      logo: "assets/img/meta_whole.jpeg",
      showCover: "logo",
      summary:
        "A looping series of 18 black-and-white comic-style drawings that gradually transform through themes from my life.",
      role: "Artist",
      timeline: "Oct - Nov, 2023",
      team: "Solo",
      tools: ["Comic illustration", "Ink"],
      links: [],
      video: "",
      sections: [
        {
          heading: "About the project",
          slideshow: {
            seconds: 1.5,
            width: 400,
            images: [
              { src: "assets/img/meta_each/meta_1.png",     caption: "" },
              { src: "assets/img/meta_each/meta_2.png",     caption: "" },
              { src: "assets/img/meta_each/meta_3.png",     caption: "" },
              { src: "assets/img/meta_each/meta_4.png",     caption: "" },
              { src: "assets/img/meta_each/meta_5.png",     caption: "" },
              { src: "assets/img/meta_each/meta_6.png",     caption: "" },
              { src: "assets/img/meta_each/meta_7.png",     caption: "" },
              { src: "assets/img/meta_each/meta_8.png",     caption: "" },
              { src: "assets/img/meta_each/meta_9.png",     caption: "" },
              { src: "assets/img/meta_each/meta_10.png",     caption: "" },
              { src: "assets/img/meta_each/meta_11.png",     caption: "" },
              { src: "assets/img/meta_each/meta_12.png",     caption: "" },
              { src: "assets/img/meta_each/meta_13.png",     caption: "" },
              { src: "assets/img/meta_each/meta_14.png",     caption: "" },
              { src: "assets/img/meta_each/meta_15.png",     caption: "" },
              { src: "assets/img/meta_each/meta_16.png",     caption: "" },
              { src: "assets/img/meta_each/meta_17.png",     caption: "" },
              { src: "assets/img/meta_each/meta_18.png",     caption: "" },
            ]
          },
          paragraphs: [
            "Each drawing changes slightly from the one before, transforming through themes from my life: basketball, my cultural identity, and my love of nature. I avoided obvious transitions and tried to surprise the viewer at each step. The final drawing loops back to the first, closing the circle."
          ],
        },
      ]
    },
  
    {
      id: "movies-in-wikipedia",
      title: "Movie Representation in Wikipedia",
      question: "Were our high school teachers right about Wikipedia being an unreliable source - movie edition?",
      year: "2025",
      categories: ["Web & data"],
      cover: "assets/img/movies_cover.png",
      showCover: true,
      summary:
        "An interactive Streamlit app that brings together IMDb performance data, Wikipedia pageviews, and Wikipedia plot summaries for more than 23,000 movies to explore how audiences engaged with films in 2024.",
      role: "Developer and analyst",
      timeline: "Nov - Dec, 2025",
      team: "Solo",
      tools: ["Python", "pandas", "SQL", "Streamlit", "Text classification"],
      links: [
        { label: "Explore the app", url: "https://cs234-amanda-cheng-movies-in-wikipedia.streamlit.app/" }
      ],
      video: "",
      sections: [
        {
          heading: "Context",
          paragraphs: [
            "Movies don't only succeed in theaters anymore. They live online. Since the COVID-19 pandemic, more people watch films at home, and with busier lives, they've become more selective about which movies are worth their time. Before pressing play, many of us look up a film's rating, its reviews, its plot, or its genre. That research has become part of how we engage with movies.",
            "I wanted to know whether that engagement leaves a trace we can measure. Wikipedia seemed like a promising place to look: people visit a movie's page when they're curious about it, and its plot summaries describe what the movie is actually about. My guiding question was how well Wikipedia works as a proxy for both audience interest and genre. I also tested a hypothesis: that films released in the 21st century draw much more Wikipedia engagement than films released in the 20th century."
          ]
        },
        {
          heading: "Process",
          paragraphs: [
            "I combined three data sources. From IMDb, I used ratings, revenue, and popularity as measures of performance, along with release years, metadata, and genre labels. From Wikipedia, I used daily pageview counts as a signal of public attention, and extracted the plot section of each movie's page as text describing its content.",
            "The genre labels from IMDb became training data for scoring plot summaries, so each movie gets a score for how strongly its plot represents each genre, instead of a single label. A movie can be mostly drama, partly thriller, and a little romance.",
            "The app has three main pages. Movies in Wikipedia compares pageviews across genres and against each film's rating, popularity, and revenue. Film Genre Classification shows the top films in each genre and the plot keywords that characterize it. Movie Composition lets visitors pick up to ten movies and compare their genre scores side by side. A Show Process mode in the sidebar reveals the datasets and steps behind every page, so visitors can see how each result was made."
          ],
          images: [
            { src: "assets/img/movies-1.jpg", caption: "[Pageviews compared with IMDb rating, popularity, and revenue.]" },
            { src: "assets/img/movies-2.jpg", caption: "[Top films and plot keywords for one genre.]" },
            { src: "assets/img/movies-3.jpg", caption: "[Comparing the genre makeup of several movies.]" }
          ]
        },
        {
          heading: "Progress",
          paragraphs: [
            "Building the Show Process mode meant documenting every step as I went: cleaning and joining datasets of different shapes, deciding which movies had enough data to keep, and checking that the genre scores matched my intuition about well-known films."
          ],
          images: [
            { src: "assets/img/movies-progress-1.jpg", caption: "[The Show Process view of a page.]" },
            { src: "assets/img/movies-progress-2.jpg", caption: "[Exploratory plots before building the app.]" }
          ]
        },
        {
          heading: "Outcome",
          paragraphs: [
            "[Add what you found: was the hypothesis about 21st-century films supported? How closely did pageviews track IMDb ratings, popularity, or revenue? One or two concrete findings make this section.]"
          ]
        },
        {
          heading: "Reflection",
          paragraphs: [
            "Pageviews are an indirect signal. They record that someone was curious, not why, or whether they liked what they found. Learning to read meaning from traces like these, carefully and without overclaiming, is close to what I want robots to do: infer what people want from the cues they already leave, without asking them to spell it out."
          ]
        }
      ]
    },
    {
      id: "plant-diagrams",
      title: "Campus flowers, up close",
      question: "What can you learn about a flower by taking it apart?",
      year: "2025",
      categories: ["Art & storytelling"],
      cover: "assets/img/flowers_sidecover.png",
      logo: "assets/img/flowers_each/flowers_1.JPG",
      showCover: true,
      summary:
        "Labeled scientific illustrations of flowers I collected on campus, dissected, and identified under the microscope.",
      role: "Illustrator and researcher",
      timeline: "Sept - Dec, 2025",
      team: "Solo",
      tools: ["Microscopy", "Dissection", "Scientific illustration"],
      links: [],
      video: "",
      sections: [
        {
          heading: "Context",
          paragraphs: [
            "I collected flowers from around campus, dissected them, and studied their structure under the microscope to identify each species. I then sketched and labeled each one. Careful observation, looking closely before drawing conclusions, is a habit from biology that I bring to every user study."
          ],
          images: [
            { src: "assets/img/plants-1.jpg", caption: "[Selected labeled diagrams.]" }
          ]
        },
        {
          heading: "Outcome",
          images: [
            { src: "assets/img/flowers_all2.png", caption: "" }
          ]
        },
        {
          heading: "Progress",
          paragraphs: [
            
          ],
          images: [
            { src: "assets/img/flowers_field.jpeg", caption: "Finding flowers on campus." },
            { src: "assets/img/flowers_dissect.jpeg", caption: "Dissecting flowers under the micriscope for organ structure" },
            { src: "assets/img/flowers_paint.jpeg", caption: "Painting!" }
          ]
        }
      ]
    }
  ];
  const MAP = {
    note: "Every project, where will you experience it, and how.",
    axes: {
      x: ["On a screen", "In the physical world"],  // [left end, right end]
      y: ["Look", "Act"]                            // [bottom end, top end]
    },
    // [x, y], each from 0 to 10
    positions: {
      "ar-robot-supervision":        [8.5, 9.5],
      "tangible-task-tokens":        [10, 9],
      "tabletop-makerspace":         [6.5, 7.5],
      "mind-vr":                     [5, 8.5],
      "subway-time-loop":            [1.5, 8],
      "interactive-fridge":          [1, 6],
      "movies-in-wikipedia":         [0, 3.5],
      "campus-memory-cards":         [7.5, 4.5],
      "consumer-culture-guide":      [4, 3],
      "childhood-room":              [9, 3],
      "global-feminism-book":        [5, 1.5],
      "plant-diagrams":              [9, 1],
      "cliff-house":                 [7, 2.5],
      "metamorphosis":               [6.5, 0.5],
      "chinese-character-animation": [1.5, 0.5]
    }
  };

  /* Placeholder covers: shown only while a project's real cover file is missing.
   Delete a line once you've added that project's real cover. */
const PLACEHOLDER_COVERS = {
  "ar-robot-supervision":        "assets/img/handoff-cover.svg",
  "mind-vr":                     "assets/img/controller-cover.svg",
  "subway-time-loop":            "assets/img/controller-1.svg",
  "interactive-fridge":          "assets/img/kiosk-cover.svg",
  "movies-in-wikipedia":         "assets/img/kiosk-1.svg",
  "childhood-room":              "assets/img/coop-cover.svg",
  "global-feminism-book":        "assets/img/coop-1.svg",
  "consumer-culture-guide":      "assets/img/handoff-1.svg",
  "chinese-character-animation": "assets/img/paintings-1.svg",
  "metamorphosis":               "assets/img/paintings-cover.svg",
  "plant-diagrams":              "assets/img/handoff-2.svg",
  default:                       "assets/img/paintings-cover.svg"  // any project not listed
};

  /* ---------------------------------------------------------
   GALLERY SECTIONS
   Any case-study section whose heading is in this list shows
   its images as squares, two per row. Write each heading in
   lowercase, exactly as it appears otherwise, e.g.
   "Early Sketches" -> "early sketches".
   --------------------------------------------------------- */
const GALLERY_HEADINGS = [
  "procress",
  "progress",
  "sketches"
  // , "sketches"   <- add more headings like this
];

  /* ---------------------------------------------------------
   Tags each case-study section with its heading so style.css
   can style it (e.g. "Progress" -> case-section--progress),
   and adds case-section--gallery to any section whose heading
   is in GALLERY_HEADINGS. Leave this block at the end of the file.
   --------------------------------------------------------- */
(function () {
  function tagSections() {
    document.querySelectorAll(".case-section").forEach(function (el) {
      var h = el.querySelector("h2");
      if (!h) return;
      var name = h.textContent.trim().toLowerCase();
      var cls = "case-section--" + name.replace(/\s+/g, "-");
      if (!el.classList.contains(cls)) el.classList.add(cls);
      if (GALLERY_HEADINGS.indexOf(name) !== -1 && !el.classList.contains("case-section--gallery")) {
        el.classList.add("case-section--gallery");
      }
    });
  }
  new MutationObserver(tagSections).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", tagSections);
})();
/* ---------------------------------------------------------
   Clickable, colored category tags.
   Turns each project's categories into buttons on the home
   cards and case-study pages. Clicking one shows only that
   category's projects. Leave this block at the end of the file.
   --------------------------------------------------------- */
   (function () {
    function slug(text) {
      return text.toLowerCase().replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    }
    function scrollToWork() {
      var head = document.querySelector(".work-head");
      var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (head) head.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    }
    function findFilter(tag) {
      var buttons = document.querySelectorAll(".filters button");
      for (var i = 0; i < buttons.length; i++) {
        if (slug(buttons[i].textContent) === tag) return buttons[i];
      }
      return null;
    }
    function showCategory(tag) {
      var filter = findFilter(tag);
      if (filter) {
        if (filter.getAttribute("aria-pressed") !== "true") filter.click();
        scrollToWork();
      } else {
        // On a case-study page: go home and apply the filter there
        try { sessionStorage.setItem("pendingTag", tag); } catch (e) {}
        location.href = "./";
      }
    }
    function fillTags(container, categories) {
      container.textContent = "";
      categories.forEach(function (c) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "tag";
        b.dataset.tag = slug(c);
        b.textContent = c;
        container.appendChild(b);
      });
    }
    function projectForCard(li) {
      var link = li.querySelector("a[href]");
      if (!link) return null;
      var href = link.getAttribute("href");
      try { href = decodeURIComponent(href); } catch (e) {}
      var best = null;
      PROJECTS.forEach(function (p) {
        if (href.indexOf(p.id) !== -1 && (!best || p.id.length > best.id.length)) best = p;
      });
      return best;
    }
    function upgrade() {
      // Home cards: tags go after the card's link, so clicking a tag doesn't open the project
      document.querySelectorAll(".grid > li").forEach(function (li) {
        if (li.querySelector(":scope > .work-tags button.tag")) return;
        var project = projectForCard(li);
        if (!project) return;
        var tags = li.querySelector(".work-tags") || document.createElement("p");
        tags.className = "work-tags";
        fillTags(tags, project.categories);
        li.appendChild(tags);
      });
      // Case-study page
      var cats = document.querySelector(".case-cats");
      var h1 = document.querySelector(".case-head h1");
      if (cats && h1 && !cats.querySelector("button.tag")) {
        var project = PROJECTS.find(function (p) { return p.title === h1.textContent.trim(); });
        if (project) fillTags(cats, project.categories);
      }
      // Filter buttons get the same data-tag for their color
      document.querySelectorAll(".filters button").forEach(function (b) {
        var s = slug(b.textContent);
        if (s !== "all" && b.dataset.tag !== s) b.dataset.tag = s;
      });
      // Arrived from a case-study tag: apply its filter
      var pending = null;
      try { pending = sessionStorage.getItem("pendingTag"); } catch (e) {}
      if (pending && findFilter(pending)) {
        try { sessionStorage.removeItem("pendingTag"); } catch (e) {}
        showCategory(pending);
      }
    }
    document.addEventListener("click", function (e) {
      var tag = e.target.closest && e.target.closest("button.tag[data-tag]");
      if (!tag) return;
      e.preventDefault();
      e.stopPropagation();
      showCategory(tag.dataset.tag);
    }, true);
    new MutationObserver(upgrade).observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener("DOMContentLoaded", upgrade);
  })();
  /* ---------------------------------------------------------
   Double-click any project image to see it enlarged.
   Click anywhere or press Escape to close.
   --------------------------------------------------------- */
(function () {
  var dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.innerHTML = '<img alt=""><p class="lightbox-caption"></p>';
  var big = dlg.querySelector("img");
  var cap = dlg.querySelector(".lightbox-caption");

  document.addEventListener("dblclick", function (e) {
    var img = e.target.closest(".case figure img");
    if (!img) return;
    if (!dlg.isConnected) document.body.appendChild(dlg);
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    var fc = img.closest("figure").querySelector("figcaption");
    cap.textContent = fc ? fc.textContent : "";
    dlg.showModal();
  });

  dlg.addEventListener("click", function () { dlg.close(); });
})();

/* ---------- Sound toggle on videos ----------
   Adds a small speaker button to the bottom-right corner of every video
   on case study pages. Videos start muted (browsers require that for
   autoplay); turning one video's sound on mutes all the others. */
   (function () {
    const ICON_OFF = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    const ICON_ON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  
    function addToggle(video) {
      if (video.dataset.soundToggle) return;
      // Home cards and map thumbnails stay silent (they sit inside links)
      if (video.closest('.work-img, .map-thumb')) return;
      video.dataset.soundToggle = 'yes';
      video.muted = true;
  
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sound-toggle';
  
      const update = () => {
        btn.innerHTML = video.muted ? ICON_OFF : ICON_ON;
        btn.setAttribute('aria-label', video.muted ? 'Turn sound on' : 'Turn sound off');
        btn.setAttribute('aria-pressed', String(!video.muted));
      };
  
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const turningOn = video.muted;
        if (turningOn) {
          document.querySelectorAll('video').forEach((v) => { if (v !== video) v.muted = true; });
          if (video.paused) video.play();
        }
        video.muted = !turningOn;
      });
      video.addEventListener('volumechange', update);
      update();
  
      const parent = video.parentElement;
      if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
      parent.appendChild(btn);
    }
  
    const scan = () => document.querySelectorAll('video').forEach(addToggle);
    scan();
    // content.js builds pages after load, so catch videos added later too
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  })();
  /* ---------- Loading screen ----------
   Waits for every image, plus the first frame of every video, then
   fades the loader out. Gives up after MAX_WAIT so a slow file never
   keeps visitors stuck on the spinner. */
(function () {
  const MAX_WAIT = 8000; // milliseconds
  document.documentElement.classList.add('is-loading');

  const hide = () => {
    const el = document.getElementById('loader');
    document.documentElement.classList.remove('is-loading');
    if (!el || el.classList.contains('is-done')) return;
    el.classList.add('is-done');
    setTimeout(() => el.remove(), 500);
  };

  const videoReady = (v) =>
    v.readyState >= 2
      ? Promise.resolve()
      : new Promise((res) => {
          v.addEventListener('loadeddata', res, { once: true });
          v.addEventListener('error', res, { once: true });
        });

  const pageLoaded = new Promise((res) =>
    document.readyState === 'complete' ? res() : window.addEventListener('load', res, { once: true })
  );

  pageLoaded
    .then(() => Promise.all([...document.querySelectorAll('video')].map(videoReady)))
    .then(hide);
  setTimeout(hide, MAX_WAIT);
})();