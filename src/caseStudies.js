const caseStudies = {
  "meal-navi": {
    slug: "meal-navi",
    kicker: "CASE STUDY · MEAL PLANNING · RESPONSIVE WEB APP",
    titleStart: "The redesign of the ",
    titleEm: "Meal-Navi",
    titleEnd: " experience.",
    meta: [
      { label: "ROLE", value: "UX/UI design · Full-stack development" },
      { label: "STACK", value: "React · Node · Express · MongoDB" },
      { label: "YEAR", value: "2026" },
      { label: "CODE", value: "GitHub ↗", href: "https://github.com/mjsdev7/Meal-Navi" },
    ],
    overview: [
      "Meal-Navi is a meal-planning app that brings the weekly planner and the shopping list into one place. I designed and built it, from the Figma screens to the front end and the back end.",
      "I built the core features first: the homepage, weekly planner and shopping list. Once they worked, I felt the design wasn’t what I had in mind, so I went back to Figma and changed direction.",
    ],
    original: [
      "The original interface used a warm colour palette, bold type and food photography to give the product an approachable start.",
      "Using it showed me where the hierarchy was weak and where screens felt inconsistent. I wanted to rethink how the design supports the product, not just refresh how it looks.",
    ],
    redesign: [
      "I moved to a more editorial direction, with serif headings, food and lifestyle photography, and more white space, while keeping the interface focused on planning meals.",
      "I carried it across the homepage, weekly planner and shopping list, and worked on the interactive components and their states so the whole app feels consistent.",
    ],
    shots: [
      { key: "home", label: "Homepage" },
      { key: "planner", label: "Weekly planner" },
      { key: "shopping", label: "Shopping list" },
    ],
    ratio: "16 / 9",

    problem: {
      paragraphs: [
        "Meal-Navi had the features it needed: a weekly planner and a shopping list in one place. But the first version looked plain, with default-looking styling that gave the product no character. People plan meals every week, so I wanted it to feel inviting to come back to.",
      ],
    },

    decisions: [
      {
        title: "A look with more character",
        challenge:
          "The first version looked plain, so nothing set it apart or gave it a personality.",
        decision:
          "I moved to an editorial direction, with serif headings, food and lifestyle photography, and more white space.",
      },
      {
        title: "The same look on every screen",
        challenge:
          "The homepage, planner and shopping list needed to feel like one product.",
        decision:
          "I carried the new direction across all three and worked on the interactive components and their states, so they behave the same way throughout.",
      },
    ],

    figma: {
      title: "In Figma",
      paragraphs: [
        "I worked out the redesign in Figma too: a design system with colours, type and components, then desktop layouts and mobile and tablet layouts. Select an image to see it full size.",
      ],
      shots: [
        {
          key: "system",
          label: "Design system",
          alt: "The Meal-Navi design system in Figma, with the colour palette, typography, components and buttons",
        },
        {
          key: "desktop",
          label: "Desktop layouts",
          alt: "Meal-Navi desktop layouts in Figma: home, planner, shopping list, log in and sign up",
        },
        {
          key: "responsive",
          label: "Mobile and tablet layouts",
          alt: "Meal-Navi mobile and tablet layouts in Figma, with menu open and closed versions",
        },
      ],
    },

    mobile: {
      title: "On a phone",
      paragraphs: [
        "I checked Meal-Navi at phone size too. Everything stacks into one column, and the navigation folds into a Menu button.",
      ],
      screens: [
        {
          key: "home",
          label: "Home",
          alt: "Meal-Navi mobile home screen with the headline, a Get started button and a photo of a salad bowl",
          text: "A headline, one button and a photo.",
        },
        {
          key: "planner",
          label: "Planner",
          alt: "Meal-Navi mobile planner with a Monday card and breakfast, lunch and dinner dropdowns",
          text: "Each day is a card with three dropdowns.",
        },
        {
          key: "shopping",
          label: "Shopping list",
          alt: "Meal-Navi mobile shopping list with an add field and items grouped under Fruit and Vegetables",
          text: "Items are grouped by type, with an add field at the top.",
        },
        {
          key: "menu",
          label: "Menu",
          alt: "Meal-Navi mobile menu open with About, Planner, Shopping List and Log Out",
          text: "The menu opens as a list of four links.",
        },
      ],
    },
    priorities: [
      { title: "Information hierarchy", text: "Clear structure for better navigation." },
      { title: "User engagement", text: "A welcoming experience that encourages return visits." },
      { title: "Interaction design", text: "Intuitive components and states." },
      { title: "Visual priorities", text: "A cohesive design language across the application." },
    ],
    outcome:
      "Meal-Navi now has its own look, carried through the homepage, the planner and the shopping list, on desktop and on a phone.",
    link: { label: "View on GitHub ↗", href: "https://github.com/mjsdev7/Meal-Navi" },
    next: { label: "Next: Camp-Navi →", href: "#/camp-navi" },
  },

  "camp-navi": {
    slug: "camp-navi",
    kicker: "CASE STUDY · CAMPING DISCOVERY · RESPONSIVE WEB APP",
    titleStart: "Finding a new direction for ",
    titleEm: "Camp-Navi",
    titleEnd: ".",
    meta: [
      { label: "ROLE", value: "UX/UI design · Full-stack development" },
      { label: "STACK", value: "Node · Express · MongoDB · Passport" },
      { label: "YEAR", value: "2026" },
      { label: "LIVE", value: "Visit site ↗", href: "https://camp-navi.vercel.app/" },
    ],
    overview: [
      "Camp-Navi helps people find places to camp across Japan. Campgrounds appear on an interactive map and in a list, each with its own page for photos, location, price and reviews. I designed it and built it, including Passport login and image uploads.",
      "I built the first version around the core features. Once it worked, I looked at it again and felt it didn’t capture what the product is about: getting outside. So I went back to Figma and changed direction.",
    ],

    problem: {
      paragraphs: [
        "Planning a camping trip means comparing location, price and atmosphere across many places. The first version had the right features, but gave no clear way to compare places or decide quickly. The information was all there. It just wasn’t prioritised.",
      ],
      goals: [
        "Help people find campsites by where they are",
        "Let people judge a place at a glance: price, location and photos",
        "Make the first screen feel like arriving somewhere, not browsing a list",
      ],
    },

    original: [
      "The first version had a map of campgrounds across Japan, a list to browse, and a page for each campground with photos, details, a map and a review form. It also had a dark mode toggle and login.",
      "It worked, but it used default-looking components and read as a standard page rather than a product with its own character.",
    ],

    audit: {
      intro: [
        "I went back through the first version screen by screen and marked where it made decisions harder.",
      ],
      image: "original-explore",
      alt: "The original campgrounds page, with a map above a list of small campground cards",
      caption: "Original campgrounds page, annotated",
      pins: [
        {
          title: "No clear starting point",
          text: "The map sits at the top with no introduction, and the list starts straight underneath it. Nothing says which to use first.",
          x: 50,
          y: 26,
        },
        {
          title: "Listings are hard to compare",
          text: "Each campground is a small image next to dense text, so the photos don’t help people tell places apart.",
          x: 22,
          y: 86,
        },
        {
          title: "Key actions are easy to miss",
          text: "Adding a campground is a small text link, so it reads as an afterthought rather than a clear action.",
          x: 21,
          y: 72,
        },
      ],
    },

    redesign: [
      "I moved to a more immersive direction: full-bleed forest photography, a light headline style with a warm gold accent, and generous space. The first screen should feel like arriving somewhere, not browsing a list.",
      "I carried it across the homepage and the main pages, keeping layout, type and spacing consistent across screen sizes.",
    ],
    shots: [
      { key: "home", label: "Homepage" },
      { key: "explore", label: "Campgrounds" },
      { key: "campground", label: "Campground page" },
    ],
    ratio: "16 / 10",

    figma: {
      title: "In Figma",
      paragraphs: [
        "I worked out the redesign in Figma. The file has a design system with colours, type styles and buttons, then desktop layouts and tablet and mobile layouts for each page. Select an image to see it full size.",
      ],
      shots: [
        {
          key: "system",
          label: "Design system",
          alt: "The Camp-Navi design system in Figma, with colours, typography, buttons and navigation",
        },
        {
          key: "desktop",
          label: "Desktop layouts",
          alt: "Camp-Navi desktop layouts in Figma: homepage, explore, campground page, discover Japan, add a campground, log in and sign up",
        },
        {
          key: "responsive",
          label: "Tablet and mobile layouts",
          alt: "Camp-Navi tablet and mobile layouts in Figma, with menu open and closed versions",
        },
      ],
    },

    mobile: {
      title: "Designed for the phone",
      paragraphs: [
        "People often look for campsites on their phones, so I treated mobile as part of the redesign rather than a scaled-down desktop site. The same visual language carries across, with layouts adjusted for smaller screens.",
      ],
      screens: [
        {
          key: "home",
          label: "Home",
          alt: "Camp-Navi mobile home screen with a forest photo and an Explore campgrounds button",
          text: "A full-bleed photo and one clear action.",
        },
        {
          key: "explore",
          label: "Explore",
          alt: "Camp-Navi mobile explore screen with a map of Japan and clustered markers",
          text: "Clustered markers let people browse by region.",
        },
        {
          key: "campground",
          label: "Campground",
          alt: "Camp-Navi mobile campground page showing the name, location, price and a photo",
          text: "Price and location come before the details.",
        },
        {
          key: "menu",
          label: "Menu",
          alt: "Camp-Navi mobile full-screen menu with Home, Explore, Login and a Join button",
          text: "A full-screen menu with one highlighted action.",
        },
      ],
    },

    decisions: [
      {
        title: "A first screen that sets the tone",
        challenge:
          "The first version opened like a standard page, so nothing told people what the product was about.",
        decision:
          "I used full-bleed photography with a single call to action, so the first screen leads people to explore.",
      },
      {
        title: "Price and location up front",
        challenge:
          "On the first campground page, price and location sat among other details and the review form, so a quick judgement took effort.",
        decision:
          "The redesigned page leads with the name, location and price, then the photo, before the longer description.",
      },
      {
        title: "A hierarchy that’s easy to scan",
        challenge:
          "Default components gave every element the same weight, so pages were hard to scan.",
        decision:
          "I paired a serif for headings with a clean sans for interface text, and used small labels to group content.",
      },
      {
        title: "Simple navigation on small screens",
        challenge:
          "A row of links doesn’t fit a phone, and too many options slow people down.",
        decision:
          "On mobile, the menu opens full screen with three links and one highlighted action.",
      },
    ],

    reflection: {
      learned: [
        "Building the first version first made it much easier to see which screens needed better hierarchy.",
        "Designing and developing the product myself meant I could adjust the interface as I built it.",
      ],
      next: [
        "Test with people planning a trip, to see whether they can find and compare campsites quickly",
        "Add filters for price, facilities and region",
      ],
    },

    outcome:
      "Camp-Navi now looks and feels like a product about camping, and works the same way on desktop and on a phone.",
    link: { label: "Visit site ↗", href: "https://camp-navi.vercel.app/" },
    next: { label: "Next: Meal-Navi →", href: "#/meal-navi" },
  },
};

export default caseStudies;