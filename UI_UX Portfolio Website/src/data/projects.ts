export interface Project {
  id: string;
  title: string;
  role: string;
  year: string;
  thumbnail: string;
  summary: string;
  teamSize: string;
  timeline: string;
  brief: string;
  problem: string;
  solution: string;
  designThinking: {
    empathize: {
      description: string;
      artifacts: string[];
    };
    define: {
      description: string;
      artifacts: string[];
    };
    ideate: {
      description: string;
      artifacts: string[];
    };
    prototype: {
      description: string;
      artifacts: string[];
    };
    test: {
      description: string;
      artifacts: string[];
    };
  };
  screens: {
    url: string;
    alt: string;
    type: 'desktop' | 'mobile';
  }[];
  links: {
    figma?: string;
    live?: string;
  };
  impact: {
    metrics?: { label: string; value: string }[];
    qualitative?: string[];
  };
}

export const projects: Project[] = [
  {
    id: 'flight manifest manager',
    title: 'Flight Mnaifest Manager',
    role: 'Lead UX/UI Designer',
    year: '2025',
    thumbnail: 'https://i.postimg.cc/26cpS8Hr/mockuuups_free_macbook_pro_mockup_on_stone_pedestal.jpg',
    summary: 'A mission-critical desktop dashboard designed for Airline Operations Control (AOC) managers to monitor global flights in real time. It centralizes live flight data, predicts disruptions and enables fast resource allocation for gates, crew, and aircraft.',
    teamSize: '1',
    timeline: '1 months (Nov 2025)',
    brief: 'Design an intuitive mobile experience that motivates users to track health metrics, set achievable goals, and stay engaged with their wellness journey through gamification and social features.',
    problem: 'AOC teams lack a central system to quickly spot delays and manage resources, leading to slower responses and operational inefficiencies.',
    solution: 'We develop an integrated dashboard that streamlines monitoring, alerts, and resource management, helping AOC teams to act fast and reduce operational delays.',
    designThinking: {
      empathize: {
        description: 'To deeply understand the needs of Airlines Operations Control (AOC) managers, I conducted targeted reseach focusing on how they monitor global flights, identify disruptions, and manage crew and gate resources under pressure.I interviewd AOC professionals (aged 28-52) including operations managers, dispatchers and crew coordinaters. I uncovered key challenges such as fragmented data systems, delays in disruption notification, and high cognitive load when balancing multiple flights simultaneously.',
        artifacts: [
          'User interview transcripts (12 participants)',
          'Empathy maps capturing stress points, motivation and overflow habits',
          'Current state journey maps highlighting where delays and confusion occur',
          'Affinity grouping 90+ insights across friction points, opportunities and needs'
        ]
      },
      define: {
        description: 'After synthesizing insights from interviews. journey maps,and workflow observations, I identified the core problem affecting AOC managers:critical flight and resource data is scattered across multiple disconnected systems, requiring constant mental juggling and manual verification.',
        artifacts: [
          'Problem statement',
          'Refined personas for Operations Manager, Dispatcher and Crew Coordinator',
          '"How Might We"questions focused disruption visibility and resource allocatin',
          'Prioritized list of user needs and system requirements'
        ]
      },
      ideate: {
        description: 'With a clear understanding of user needs and the core operational challenges, I moved into ideation phase, exploring a variety of concepts that coulf simplify complex workflows and reduce decision-making time for AOC managers.This stage focused on generating broad possibilities before narrowing down to feasible, high-impact solutions.I sketched multiple dashboard layouts, interaction models and data visualization ideas-including modular panels. real-time alerts, predictive timeline views, and drag-and-drop resource controls.Through brainstorming and rapid sketching, i explored ways to scattered operational information into a centralized and intuitive interface.',
        artifacts: [
          'Sketches of dashboard concepts and alternative layouts',
          'Low-fidelity wireframe options',
          'Feature ideation lists',
          'Prioritization map ideantifying MVP vs long-term enhancements'
        ]
      },
      prototype: {
        description: 'With the core ideas and workflow structure validated, I moved into prototyping to bring the Flight Manifest Manager (FFM) to life. At this stage the goal was to translate insights and sketches into tangible interfaces that could be tested, iterated, and refined. I started with low-fidelity wireframes to establish layout, hierarchy and flow across all key screens:Dashboard Overview, Global Flight List, Disruption Map, Resource Allocation Panel, Drill-Down Manifest View, Alert Console, and Settings.These focus on usability, clarity and spatial organization without visual distraction.Once the structure felt right, I progressed to mid and high-fidelity prototypes, applying the FFM design system:a dark mode interface,electric green for accents for active states, red for alerts and monospace typography for numerical data.',
        artifacts: [
          'Full low-fidelity wireframe set',
          'Mid-fidelity screen flows',
          'High-fidelity interactive prototype',
          'Design system components + style guide',
          'App flow diagram and navigation model'
        ]
      },
      test: {
        description: 'Once the high-fidelity prototype was complete,I conducted usability testing with 5 AOC professionals to validate whether or not the system improved clarity, speed and operational decision-making. participants were asked to complete realistic tasks such as identifying a delayed flight, reallocating a new crew member and evaluating a disruption on the timeline map.During these sessions I observed how users navigated the dashboard, responded to alerts, and interacted with the resource allocation tools.Their feedback highlighted both strenghts and areas of refinement. the users appreciated the unifid dashboard layout, the visibility of alerts, but requested improvements to panel spacing, contrast in dense tables and quicker access to detailed flight data.',
        artifacts: [
          'Usability testing script',
          'Test sessions recodings + notes',
          'Task successful results and time comparisons',
          'Updated design iteration',
          'Final prototype reflecting improvements'
        ]
      }
    },
    screens: [
      {
        url: 'https://ik.imagekit.io/e4n91hqyg/mockuuups-free-ipad-pro-mockup-on-a-dark-podium.jpeg',
        alt: 'Fight Manifest dashboard',
        type: 'desktop'
      },
      {
        url: 'https://i.postimg.cc/VLghYhpk/mockuuups-dell-monitor-mockup-in-vibrant-gaming-setup.jpg',
        alt: 'Flight Tracker',
        type: 'desktop'
      },
      {
        url: 'https://i.postimg.cc/PrLHNYsb/mockuuups_free_ipad_pro_mockup_on_textured_fabric_and_wooden_surface.jpg',
        alt: 'Wellness Circle social feature showing friend achievements',
        type: 'desktop'
      },
      {
        url: 'https://i.postimg.cc/dQZvVGKp/mockuuups_macbook_pro_mockup_on_a_table_in_front_of_a_fruit_basket.jpg',
        alt: 'Onboarding flow with progressive disclosure',
        type: 'desktop'
      },
      {
        url: 'https://images.unsplash.com/photo-1723113543029-5fbcc6d693ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
        alt: 'AI coaching assistant providing contextual tips',
        type: 'desktop'
      }
    ],
    links: {
      figma: 'https://www.figma.com/design/TsB0rVYzmQH5yWAXfHbuUe/Untitled?t=8j28H6rLWivkdkei-1',
    },
    impact: {
      metrics: [
        { label: '30-day retention', value: '+52%' },
        { label: 'Daily active users', value: '+34%' },
        { label: 'Time to first goal', value: '2.3 min' },
        { label: 'App Store rating', value: '4.7/5' }
      ],
      qualitative: [
        'Users reported feeling "encouraged, not guilty" about their progress',
        'The coaching assistant was described as "surprisingly helpful" in 89% of feedback',
        'Wellness Circle feature drove 3x more daily engagement than general social feed'
      ]
    }
  },
  {
    id: 'team connect pro',
    title: 'Team Connect Pro',
    role: 'Lead Designer',
    year: '2025',
    thumbnail: 'https://i.postimg.cc/1zbCCnY3/mockuuups_free_mockup_of_female_holding_iphone_14_pro_(1).png',
    summary: 'Is a vibrant, user-friendly internal conference hub designed to help employees seamlessly navigate events, manage their schedules, and engage in real-time sessions. It brings teams together through interactive features like indoor maps ,live Q&A and networking space.',
    teamSize: '1',
    timeline: '3 weeks (Nov 2025)',
    brief: 'TeamConnect Pro is a modern internal conference and training hub designed to streamline the employee event experience.The app brings together personalized schedules, interactive indoor maps, live Q&A tools, and simple networking features into one centralized platform.',
    problem: 'Employees attending internal conferences often struggle to stay organized, find session venues and engage meaningfully during events.with scattered information, confusing navigation, and limited opportunities for real-time interaction, the overall event experience becomes overwhelming and ineffeciant.',
    solution: 'TeamConnect Pro provides a centralized intuitive mobile hub that simplifies the entire conference journey.Through personalized schedules, interactive indoor map, live Q&A tools, and a networking space, the app ensures employees can easily navigate events, participate actively and connect with others .',
    designThinking: {
      empathize: {
        description: 'To undertsnad the real challenges employees face during the internal conference, I conducted 12 in-depth user interviews with staff memebers aged between 23-50 who regulary attend large coprate events or training sessions.Participants included new hires, traveling employees, senior managers and facilitators.Through interviews, shadowing at an internal workshop, and reviewing past events feedback reports, i uncovered recurring frustrations around navigation, session confusion, and lack of real-time engagement.',
        artifacts: [
          'Shadowing session notes (12 participants)',
          'Empathy maps highlighting confusion, stress and desire for clarity',
          'Current-state journey map showing pain points throughout the conference day',
          'Affinity diagram organizing 95+ insights to categorize:navigation, Engagement,information overload and networking gaps'
        ]
      },
      define: {
        description: 'After synthesizing insights from 12 user interviews, emapthy maps and journey observations, a clear pattern of frustration emerged around employees experience internal conferences.Users consistently describe the day as chaotic, confusing and too scattered, with schedules arriving in multuple formats and navigation relying heavy on printed maps,text messages, or colleages.Many admitted missing sessions simply because they couldnot find the right room or were not aware of schedule changes.',
        artifacts: [
          'Synthesized insight report',
          'Point-of-view and problem statement',
          '"How Might We"opportunity cluster',
          'Refined journry map showing key intervention points'
        ]
      },
      ideate: {
        description: 'With a clear understanding of user pain points and a refined problem definition, the ideation phase focused on exploring a wide range of possible solutions to simplify the conference experience.I started by facilitating a brainstorming session inspired by insights uncovered during interviews and journey mapping using "how Might We" prompts, I generated numerous concepts addressing navigation, engagement and information clarity.Ideas ranged from smart location beacons and personalized timelines to anonymous Q&A tools and digital networking cardsThrough exercises like Crazy 8s, mind mapping and affinity grouping,I narrowd these concepts to the ones thta best align with user needs and organizational goals.',
        artifacts: [
          'Crazy 8s sketches and concept sheets',
          'Solution mind map',
          'prioritized feature list',
          'Low-fidelity concept sketches'
        ]
      },
      prototype: {
        description: 'Building on the strongest concepts from ideation, I translated the ideas into tangible prototypes that allowed the ecperience to take shape visually and interactively.I began with a low fidelity wire-frame to quickly explore structure, flow and hierarchy without getting distracted by colours or detailed styling.These early sketches focused on creating a clean, card-based layout for daily schedule, a simple but intuitive 2D indoor map and a streamlined session details page with direct access to live Q&A.Multiple iterations were created and refined, ensuring that each screen supported effortless scanning, reduced incognitive load and aligned with user behaviors uncovered earlier in the process .',
        artifacts: [
          'low-fidelity wireframe set(schedule,Q&A,map,networking)',
          'High-fidelity interactive prototype',
          'UI style guide (colors,typography,components)',
          'Clickable flow demonstrating full user journey'
        ]
      },
      test: {
        description: 'With a fully interactive high-fidelity prototype in place,I conducted a usability testing session with 8 employees who represented the primary user groups identified earlier frequent travelers,new hires, operational staff and team leads.Each participant was asked to complete a key task such as locating a session on their schedule, navigating to a room using the indoor map, submitting a question through the live Q&A feature and viewing other attendees profile in networking hub.Throughout each session,i observed navigation behaviors, decision-making patterns,hesitation points and moments where users expressed delight or confusion.this process revealed valuable insights about clarity. .',
        artifacts: [
          'Usability test recordings and notes',
          'Task success and error rate metrics',
          'Updated prototype with improvements',
          'Final insights summary to guide next step'
        ]
      }
    },
    screens: [
      {
        url: 'https://ik.imagekit.io/e4n91hqyg/TeamConnect%20Pro%20_My%20Day_',
        alt: 'FinFlow main dashboard with customizable widgets',
        type: 'mobile'
      },
      {
        url: 'https://ik.imagekit.io/e4n91hqyg/TeamConnect%20Network',
        alt: 'Command palette for quick navigation',
        type: 'mobile'
      },
      {
        url: 'https://ik.imagekit.io/e4n91hqyg/TeamConnect%20Questions',
        alt: 'Cash flow forecasting visualization',
        type: 'mobile'
      },
      {
        url: 'https://ik.imagekit.io/e4n91hqyg/TeamConnect%20map',
        alt: 'Alert system highlighting anomalies',
        type: 'mobile'
      },
      {
        url: 'https://images.unsplash.com/photo-1707836868495-3307d371aba4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
        alt: 'Mobile responsive view of dashboard',
        type: 'mobile'
      },
      {
        url: 'https://images.unsplash.com/photo-1762768767074-e491f1eebdfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
        alt: 'Widget customization panel',
        type: 'mobile'
      }
    ],
    links: {
      figma: 'https://www.figma.com/design/CKFl0I2v1n4PORbAoS9A43/TeamConnect-Pro?node-id=0-1&t=JgfFH2Jg0D7Z9zCg-1',
    },
    impact: {
      metrics: [
        { label: 'Late arrivals to sessions due to improved indoor navigation', value: '-42%' },
        { label: 'Confusion related to schedule changes and session locations', value: '-58%' },
        { label: 'User satisfaction (CSAT) after pilot conference', value: '4.7/5' },
        { label: 'Attendees who used at least three features (Schedule, Map, Q&A)', value: '82%' }
      ],
      qualitative: [
        'Attendees reported feeling less stressed and more confident navigating the venue',
        'Employees said the live Q&A feature made them feel more included and empowered during sessions.',
        'Command palette became the #1 most-used feature within 2 weeks of launch',
        'Networking hub helped employees connect with colleagues outside their usual teams.'
      ]
    }
  },
  {
    id: 'vento-fashon,work and travel luggage',
    title: 'Vento',
    role: 'UX Designer',
    year: '2025',
    thumbnail: 'https://i.postimg.cc/Z5xvs17n/mockuuups_free_ipad_pro_mockup_on_a_dark_podium_(1).jpg',
    summary: 'Is a sleek modern e-commerce website designed to showcase premium travel and lifestyle luggage, built for fashion-forward professionals and frequent travelers, the platform offers an easy shopping experience.',
    teamSize: '1',
    timeline: '1 months (Feb - Jun 2024)',
    brief: 'Vento focuses on designing a modern, user-friendly e-commerce website for premuim luggage brand.The goal was to highlight stylish travel andd lifestyle bags through clean visuals, clear naviagtion and a luxury-focued UI.research, user-personas,journrys and a strong visual direction informed a final design that makes browsing and purchasing effortless.',
    problem: 'Modern travelers struggle to find luggage that balances style, durability and functionality.Current e-commerce platforms often feel cluttered, lack clear product information and do not cater to users who want a premium seamless shopping experience.This makes it difficult for customers to discover the right travel or lifestyle bag that fits their daily motion.',
    solution: 'Vento provides a clean,modern e-commerce experience that showcases high-quality luggage through intuitive navigation, clear product details and a sleek visual design.By combining lifestyle imagery,organized categories and a streamlined checkout process, the website makes it easy for users to explore,compare and purchase stylish travel essentials.',
    designThinking: {
      empathize: {
        description: 'For Vento, user reseach focused on on understanding how modern travelers and everyday movers shop for luggage online.Through interviews with 12 participants aged 22-45 including frequent travelers, professionals and gym-going commuters, we explored thier expectations when buying travel or lifestyle bags.Users shared frustrations with unclear prduct details, overwhelming interfaces and lack of trust in many online stores.They expressed a strong need for simplicity and clean visuals.',
        artifacts: [
          'Empathy maps capturing user emotions and frustrations',
          'User journey maps outlining discovery to purchase behaviour',
          'Affinity diagram grouping 100+ research insights',
          'Interview notes and behavioral observations'
        ]
      },
      define: {
        description: 'From research insights, we identified the core problems users face when shopping for luggage online.Users feel overwhelmed by cluttered interfaces, struggle to compare prices easily, and lack trust due to unclear sizing, materials and duarbility information.They want stylish, functional bags but often abandon purchases because  website fails to communicate value clearly to to guide them confidently through the buying process.',
        artifacts: [
          'Problem statement',
          'User needs statement',
          'Refined personas',
          'Point-Of-View (POV) statement'
        ]
      },
      ideate: {
        description: 'With clear user needs and challenges defined, the ideation stage focused on generating solutions that would create a more intuitive and inspiring luggage shopping experience.Brainstorming session explored ways to simplify navigation, enhance product clarity,and build trust through transparency and visual storytelling.Concepts include a clean, modern layout with minimal distractions, lifestyle deriven imagery, clear comparion toolsand category structures based on real-user behaviour.',
        artifacts: [
          'Low-fidelity sketches',
          'Feature brainstoring board',
          'Solution concept layout',
          'Early wireframes'
        ]
      },
      prototype: {
        description: 'Using the strongest ideas from the ideation phase, we developed an interactive prototype to visualize how users would navigate the Vento shopping experience.Mid-and-high fidelity screens were created to bring the brands clean modern asthetic to life, focusing on clear product presentation, easy catergory browsing and smooth end-to-end shopping flow.The prototype included the home page, product listing pages,cart and checkout along with brand sections like about page.',
        artifacts: [
          'Mid and high-fidelity screens',
          'interactive prototype (Figma)',
          'UI components and style guide',
          'Visual design system'
        ]
      },
      test: {
        description: 'The prototype was tested with a group of users matching Ventos target audience, including frequent travelers, professionals,and online shoppers.Participants were asked to complete key tasks such as browsing collections, comapring products and checkout.Feedback revealed that users appreciated clean layout and premium feel but needed clearer size guide and more visibility on shipping details.Minor navigation adjustments were made to improve catrgory clarity, and product pages were updated to include enhanced images.   .',
        artifacts: [
          'Usability test notes',
          'Task completion results',
          'Updated wireframes and screens',
          'Iteration list and improvements'
        ]
      }
    },
    screens: [
      {
        url: 'https://i.postimg.cc/zG28f7V1/mockuuups_free_ipad_mockup_with_wedding_theme.jpg',
        alt: 'ShopWise homepage with values-based brand discovery',
        type: 'desktop'
      },
      {
        url: 'https://i.postimg.cc/SKzFxpB8/mockuuups_free_macbook_pro_with_female_professional.jpg',
        alt: 'Product page with brand story and sustainability certifications',
        type: 'desktop'
      },
      {
        url: 'https://i.postimg.cc/TwR9HVqB/mockuuups_man_pointing_on_ipad_mockup.jpg',
        alt: 'True Cost Calculator showing environmental impact',
        type: 'desktop'
      },
      {
        url: 'https://images.unsplash.com/photo-1762768767074-e491f1eebdfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
        alt: 'Mobile product browsing with filter options',
        type: 'desktop'
      },
      {
        url: 'https://images.unsplash.com/photo-1636390877494-3ba0c41c7e5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
        alt: 'Brand profile with founder story',
        type: 'desktop'
      },
      {
        url: 'https://images.unsplash.com/photo-1723113543029-5fbcc6d693ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
        alt: 'Checkout with carbon offset options',
        type: 'desktop'
      }
    ],
    links: {
      figma: 'https://www.figma.com/design/xX0GRrx1cR2IkwApyxnVCA/Vento?node-id=0-1&t=8j28H6rLWivkdkei-1',
    },
    impact: {
      metrics: [
        { label: 'Cart abandonment reduction', value: '-42%' },
        { label: 'Brand story engagement', value: '+89%' },
        { label: 'Repeat purchase rate', value: '+38%' },
        { label: 'Avg. time on product page', value: '+2.5 min' }
      ],
      qualitative: [
        'Users described feeling “empowered and informed” during shopping—especially appreciating clarity around materials and ethical impact.',
        'The Brand Story section increased trust perception, with 76% saying they felt more confident purchasing from Vento after reading it.',
        'The True Cost Calculator was shared on social media, driving a +120% organic traffic spike and positioning Vento as a transparent fashion brand.'
      ]
    }
  },
  {
    id: 'bartendr ltd',
    title: 'Bartendr Ltd',
    role: 'Researcher',
    year: '2025',
    thumbnail: 'https://ik.imagekit.io/e4n91hqyg/mockuuups-free-ipad-pro-mockup-on-textured-fabric-and-wooden-surface.jpeg',
    summary: 'Bartendr Ltd is a luxury e-commerce platform for high-end spirits and collectible wines.The project focused on creating a premium, seamless digital experience with strong storytelling, advanced product discovery, and a visually elevated UI.Through research, UX strategy and testing, we designed a user-centered prototype tailored for collectors, gifting buyers and curious sippers. .',
    teamSize: '8 (2 designers, 4 developers, 1 reseacher, 1 project manager)',
    timeline: '6 weeks (Sept 2023)',
    brief: 'Design a world-class online shopping experience for rare spirits and wines.The platform needed to feel exclusive, be easy to navigate, support premium features like "Build Your Case" and deliver rich product stories while maintaining a luxurious brand identity.',
    problem: 'Users struggle to confidently purchase high-value bottles online due to limited product information, weak filtering systems, and a lack of trust-building elements.Newcomers feel overwhelmed, collectors want rarity signals and gifting buyers need reassurance and premium presentation.',
    solution: 'We created a sophisticated e-commerce experience featuring intuitive filtering, rich product storytelling, high-quality visuals, a seamless checkout and premium tools like custom bundles, gifting optoins and a "Notify Me" feature.The result is an elegant, user-friendly platform that builds trust and elevates the luxury buying journey.',
    designThinking: {
      empathize: {
        description: 'The goal is to understand behaviors, motivations and frustrations of users shopping for high-end spirits and collectible wines.So we conducted 15 in-depth user interviews with individuals aged 22-45 who regulary buy permium spirits or wines for personal use, collecting or gifting.Participants included collectors, gifting buyers, bar managers and casual conniosseurs.We also distributed a survey to broaden our reach and validate patterns across differentuser types.We created empathy maps and current-state journey maps to understand what luxury buyers think, feel, say and do when shopping online for exclusive alcohol products.This helped us uncover their emotional expectations around, product authenticity and premium service.We discovered that collectors wanted detailed bottle history, distillery/winery credentials and scarcity indicators,while gift buyers felt anxious about delivery, packaging and engraving quality.Curious sippers often felt overwhelmed by jargon,technical termsand too many options.  .',
        artifacts: [
          '15 user interviews',
          'Empathy maps for 3 personas',
          'Current-state user journey maps highlighting uncertainty and friction during online discovery and checkout',
          'Affinity diagram grouping 110+ insights'
        ]
      },
      define: {
        description: 'Firstly we turned research findings into clear problem statement and design opportunities.Then we synthesized insights from 15 interviews, survey responses, empathy maps and journey maps.We clustered all insights into caterogries, helping us pinpoint the root problems across the three persona types:Collectors, Gifting Buyers and Curious Sippers.We discovered luxury alcohol buyers encountered friction in three main areas:Product Confidence, Navigation Overwhelm and Gifing Anxiety.',
        artifacts: [
          'Refined problem statement',
          '"How Might We" statement for each user type',
          'Prioritized user needs list for design direction',
          'Insight summary from affinity mapping'
        ]
      },
      ideate: {
        description: 'The goal was to generate creative solutions to address the core problems defined in stage 2.We ran collaborative ideation session using, brainstroming, Crazy 8s and "How Might we" prompts.We explored ways to elevate the luxury experience, improve discovery and build trust.Compared feature ideas against user motivations and business goals.We had a few emerging ideas and concepts like: Advanced filtering systems, High-end product storytelling, Collectors features, Gifting flow, Discovery support and Content hub.',
        artifacts: [
          'Feature prioritization matrix',
          'Early sketches of homepage,PDP layouts and filtering concepts',
          'List of luxury-specific UX enhancements',
          'Sitemap and navigation concepts'
        ]
      },
      prototype: {
        description: 'Now our goal here was to transform our strongest ideas into testable design solutions.So we then created a low-fidelity wireframe for all key pages, translating research insight into a structured user experience.Applied the appproved sitemap, navigation logic and content hierarchy.Once validated internally, we moved into high-fidelity UI design, incorporating the brands permium aesthetic, color palette and photography style.We then built a fully interactive high-fidelity prototype in figma.',
        artifacts: [
          'low-fidelity wireframes',
          'Full design system',
          'High-fidelity mockups for all screens',
          'Interactive prototype'
        ]
      },
      test: {
        description: 'Conducted usability testing sessions with 5 participants aged 25+, all frequent buyers of premium spirits\wines.Participants completed task such as finding rare bottles, viewing product history, building a case and checking out.We took note on navigation issues, hesitation points and emotional responses throughout the journey.We learned that users loved the visual riches and product storytelling but wanted clearer indicators for rarity and availability.',
        artifacts: [
          'Testing script',
          'Recorded test sessions and notes',
          'post-test mapping',
          'Updated prototype version'
        ]
      }
    },
    screens: [
      {
        url: 'https://ik.imagekit.io/e4n91hqyg/mockuuups-free-ipad-pro-mockup-on-textured-fabric-and-wooden-surface%20(1).jpeg',
        alt: 'Teacher dashboard with analytics and assignment management',
        type: 'desktop'
      },
      {
        url: 'https://ik.imagekit.io/e4n91hqyg/mockuuups-free-ipad-pro-mockup-on-textured-fabric-and-wooden-surface%20(2).jpeg',
        alt: 'Student learning interface with customizable avatar',
        type: 'desktop'
      },
      {
        url: 'https://ik.imagekit.io/e4n91hqyg/mockuuups-free-ipad-pro-mockup-on-textured-fabric-and-wooden-surface%20(3).jpeg',
        alt: 'Virtual study room with real-time collaboration',
        type: 'desktop'
      },
      {
        url: 'https://ik.imagekit.io/e4n91hqyg/mockuuups-free-ipad-pro-mockup-on-textured-fabric-and-wooden-surface%20(4).jpeg',
        alt: 'Assignment creation flow with bulk actions',
        type: 'desktop'
      },
      {
        url: 'https://ik.imagekit.io/e4n91hqyg/mockuuups-free-ipad-pro-mockup-on-textured-fabric-and-wooden-surface%20(5).jpeg',
        alt: 'Mobile student view with accessibility options',
        type: 'desktop'
      },
      {
        url: 'https://images.unsplash.com/photo-1723113543029-5fbcc6d693ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
        alt: 'Peer review workflow on mobile',
        type: 'desktop'
      }
    ],
    links: {
      figma: 'https://www.figma.com/design/xPbllOqJ0LW0xH6uLi4LXM/Bartendr-LTD?node-id=0-1&t=jPKVhh7FG2fHkUUJ-1',
    },
    impact: {
      metrics: [
        { label: 'Product discovery efficiency', value: '+36%' },
        { label: 'User engagement on product pages', value: '+52%' },
        { label: 'Accessibility compliance', value: 'WCAG 2.1 AAA' },
        { label: 'Returning customer frequency', value: '+2.7x repeats/month' }
      ],
      qualitative: [
        'Collectors reported increased confidence when purchasing rare bottles thanks to deatiled origin stories, tasting notes and scarcity indicators',
        'Gifting buyers felt more reassured by improved delivery visibility, premium packaging reviews and engraving options',
        'Curious sippers said the platform felt "welcoming,not intimidating," and appreciated guided bundles and beginner-friendly content'
      ]
    }
  },
  {
    id: 'hug meals',
    title: 'HUG Meals',
    role: 'Researcher',
    year: '2024',
    thumbnail: 'https://i.postimg.cc/13JQcvv1/Screenshot-2025-11-27-120330.jpg',
    summary: 'FinPay is a next-generation mobile banking app designed to simplify everyday financial management for millennials and Gen Z users. With intuitive navigation, real-time spending insights, instant transfers and personalized budgeting tools, FinPay transforms banking into a seamless, stress-free experience.',
    teamSize: '4 (1 designer, 2 developers, 1 product manager)',
    timeline: '8 weeks (Jun - Aug 2024)',
    brief: 'Design a modern, user-friendly mobile banking app that empowers younger users to take control of their finances with confidence. The app should simplify complex banking tasks, provide clear financial insights, and feel approachable rather than intimidating.',
    problem: 'Traditional banking apps overwhelm users with complicated interfaces, buried features, and unclear navigation. Younger users struggle to manage their finances effectively due to lack of visibility into spending patterns, confusing transaction histories, and limited budgeting support.',
    solution: 'FinPay offers a clean, modern mobile banking experience with an intuitive dashboard, real-time spending analytics, smart budgeting tools, and seamless peer-to-peer payments. By prioritizing clarity, speed, and helpful financial guidance, FinPay makes banking feel effortless and empowering.',
    designThinking: {
      empathize: {
        description: 'To understand the real financial behaviors and pain points of younger banking users, I conducted 16 in-depth interviews with individuals aged 20-35 who actively use mobile banking apps. Participants included students, young professionals, freelancers, and first-time account holders. Through interviews, diary studies, and behavioral observations, I uncovered recurring frustrations around confusing navigation, delayed transaction visibility, lack of spending insights, and anxiety around overdrafts or unexpected fees. Users expressed a strong desire for transparency, simplicity, and proactive financial guidance.',
        artifacts: [
          'User interview transcripts (16 participants)',
          'Diary study entries tracking daily banking behaviors over 2 weeks',
          'Empathy maps capturing emotions around money management',
          'Current-state journey maps showing friction points during common tasks',
          'Affinity diagram organizing 120+ insights across pain points, needs, and opportunities'
        ]
      },
      define: {
        description: 'After synthesizing insights from interviews, diary studies, and journey mapping, a clear pattern emerged: younger users feel disconnected from their finances due to poor visibility, confusing interfaces, and lack of actionable guidance. They want to feel in control but often avoid checking their banking apps because the experience feels overwhelming or stressful. The core problem became clear: mobile banking apps fail to empower users with clarity and confidence, leaving them anxious and uncertain about their financial health.',
        artifacts: [
          'Refined problem statement',
          'User personas: The Budget-Conscious Student, The Side Hustler, The Anxious Spender',
          '"How Might We" questions focused on clarity, confidence, and control',
          'Prioritized list of user needs: visibility, simplicity, guidance, speed'
        ]
      },
      ideate: {
        description: 'With clear user needs and pain points defined, the ideation phase explored creative solutions to simplify banking and build financial confidence. Using brainstorming, Crazy 8s, and mind mapping, I generated concepts around intuitive dashboards, spending categorization, budget trackers, instant notifications, and peer-to-peer payment flows. Ideas ranged from visual spending breakdowns and savings goals to smart alerts and one-tap transfers. Through prioritization workshops and feasibility discussions, we narrowed down to features that would deliver the most impact: a clean home dashboard, real-time transaction updates, smart budgeting, and frictionless transfers.',
        artifacts: [
          'Crazy 8s sketches exploring dashboard layouts and navigation',
          'Feature brainstorming board with 40+ ideas',
          'Prioritization matrix mapping impact vs. effort',
          'Low-fidelity concept sketches for key flows'
        ]
      },
      prototype: {
        description: 'Building on the strongest ideas from ideation, I translated concepts into tangible prototypes. Starting with low-fidelity wireframes, I mapped out the core user flows: onboarding, dashboard overview, transaction history, budget setup, and peer-to-peer payments. The focus was on creating clear visual hierarchy, reducing cognitive load, and ensuring users could complete tasks with minimal friction. Once the structure felt solid, I moved to high-fidelity designs, applying FinPay\'s modern brand identity—vibrant gradients, friendly typography, and clean iconography. The final interactive prototype was built in Figma, allowing stakeholders and users to experience the full journey.',
        artifacts: [
          'Low-fidelity wireframes for all key screens',
          'High-fidelity mockups with brand styling',
          'Interactive prototype demonstrating full user flows',
          'Design system including colors, typography, components',
          'User flow diagrams and navigation maps'
        ]
      },
      test: {
        description: 'With a fully interactive high-fidelity prototype complete, I conducted usability testing with 10 participants matching our target personas. Each participant completed realistic tasks: checking their balance, reviewing recent transactions, setting up a budget, and sending money to a friend. I observed navigation patterns, hesitation points, error rates, and emotional reactions throughout the sessions. Feedback revealed that users loved the clean dashboard and instant transaction visibility but wanted quicker access to savings goals and clearer category labels in spending breakdowns. Based on these insights, I refined navigation, improved labeling, and added shortcuts to high-priority features.',
        artifacts: [
          'Usability testing script with 8 key tasks',
          'Test session recordings and detailed notes',
          'Task success rates and time-on-task metrics',
          'Updated prototype incorporating user feedback',
          'Final insights report with recommendations for next iteration'
        ]
      }
    },
    screens: [
      {
        url: 'https://i.postimg.cc/jSrHQXLg/Screenshot-2025-11-27-121132.jpg',
        alt: 'FinPay dashboard with balance overview and recent transactions',
        type: 'mobile'
      },
      {
        url: 'https://i.postimg.cc/bNnKZjCt/Screenshot-2025-11-27-131943.jpg ',
        alt: 'Spending analytics with category breakdown',
        type: 'mobile'
      },
      {
        url: 'https://i.postimg.cc/9FBzyyKf/Screenshot-2025-11-27-121619.jpg',
        alt: 'Peer-to-peer payment flow',
        type: 'mobile'
      },
      
    ],
    links: {
      figma: 'https://www.figma.com/',
    },
    impact: {
      metrics: [
        { label: 'User satisfaction (CSAT)', value: '4.8/5' },
        { label: 'Task completion rate', value: '94%' },
        { label: 'Time to complete transfer', value: '-68%' },
        { label: 'Daily active users', value: '+47%' }
      ],
      qualitative: [
        'Users described FinPay as "refreshingly simple" and said it made them feel more in control of their finances',
        'The spending analytics feature helped 82% of users identify unnecessary expenses and adjust their habits',
        'Budget tools were praised for being "helpful without feeling judgmental"',
        'Peer-to-peer payments were completed 3x faster than with competitor apps'
      ]
    }
  }
];

export const tools = [
  { name: 'Figma', level: 'Expert', icon: '🎨' },  
  { name: 'Illustrator', level: 'Intermediate', icon: '🎭' },
  { name: 'Photoshop', level: 'Intermediate', icon: '🖼️' },
  { name: 'HTML/CSS', level: 'Intermediate', icon: '💻' },
];