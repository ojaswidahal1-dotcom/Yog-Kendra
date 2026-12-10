/* ==========================================================================
   SITE CONTENT DATA — programs, retreats, events, testimonials, gallery, blog.
   Edit text here and the cards across the site update automatically.
   Image paths are relative to the site root (they are adjusted per page).
   ========================================================================== */
window.SITE_DATA = {

  /* ---------------- Yoga programs ---------------- */
  programs: [
    {
      id: "hatha", category: "foundational", level: "All levels",
      title: "Hatha Yoga",
      image: "assets/images/program-hatha.svg",
      short: "A steady, classical practice of postures and breath that builds strength, flexibility and calm.",
      description: "Hatha Yoga is the foundation of most modern yoga styles. Classes move at a gentle pace, holding each posture long enough to explore alignment and breath. It is an ideal place to begin and a grounding practice to return to.",
      benefits: ["Improves flexibility and posture", "Builds steady, functional strength", "Calms the nervous system", "Teaches breath awareness"]
    },
    {
      id: "ashtanga", category: "dynamic", level: "Intermediate",
      title: "Ashtanga Yoga",
      image: "assets/images/program-ashtanga.svg",
      short: "A disciplined, flowing sequence linking breath and movement to build heat, focus and stamina.",
      description: "Ashtanga follows a set series of postures practised in the same order, linked by breath. The repetition becomes a moving meditation and a clear way to notice progress over time.",
      benefits: ["Develops stamina and core strength", "Builds focus and discipline", "Generates internal heat", "Creates a consistent daily routine"]
    },
    {
      id: "vinyasa", category: "dynamic", level: "All levels",
      title: "Vinyasa Yoga",
      image: "assets/images/program-vinyasa.svg",
      short: "Creative, breath-led sequences that flow from one posture to the next.",
      description: "Vinyasa classes link postures into smooth, varied sequences, guided by the rhythm of the breath. Each class is a little different, keeping the practice fresh and energising.",
      benefits: ["Improves cardiovascular fitness", "Enhances coordination and balance", "Releases stress through movement", "Keeps practice varied and engaging"]
    },
    {
      id: "meditation", category: "mind", level: "All levels",
      title: "Meditation",
      image: "assets/images/program-meditation.svg",
      short: "Guided sessions that train attention and bring stillness to a busy mind.",
      description: "Our meditation sessions introduce simple, time-tested techniques — breath awareness, mantra, and guided relaxation — so you can find quiet focus and carry it into daily life.",
      benefits: ["Reduces stress and anxiety", "Improves concentration", "Supports better sleep", "Cultivates emotional balance"]
    },
    {
      id: "pranayama", category: "mind", level: "All levels",
      title: "Pranayama",
      image: "assets/images/program-pranayama.svg",
      short: "Traditional breathing practices to energise the body and settle the mind.",
      description: "Pranayama is the yogic science of breath. Under careful guidance you will learn techniques such as Anulom Vilom, Bhramari and Kapalbhati, and how to use them safely.",
      benefits: ["Improves lung capacity", "Balances energy levels", "Calms the mind quickly", "Supports meditation practice"]
    },
    {
      id: "beginners", category: "foundational", level: "Beginner",
      title: "Yoga for Beginners",
      image: "assets/images/program-beginners.svg",
      short: "A welcoming introduction to postures, breathing and relaxation — no experience needed.",
      description: "Designed for complete newcomers, this program breaks down the basics step by step. You will learn safe alignment, simple breathing and relaxation in a supportive, unhurried setting.",
      benefits: ["Learn safe foundations", "Build confidence on the mat", "Gentle on the body", "Small, supportive groups"]
    },
    {
      id: "personal", category: "personal", level: "Personalised",
      title: "Personal Yoga Sessions",
      image: "assets/images/program-personal.svg",
      short: "One-to-one sessions tailored to your body, goals and schedule.",
      description: "Private sessions are shaped entirely around you — whether you are recovering from strain, preparing for a goal, or simply prefer individual attention. Sessions can be arranged at the kendra.",
      benefits: ["Fully personalised sequences", "Flexible timing", "Focused, individual attention", "Progress at your own pace"]
    }
  ],

  /* ---------------- Retreats ---------------- */
  retreats: [
    {
      id: "himalayan-retreat", title: "Himalayan Yoga Retreat",
      image: "assets/images/retreat-himalaya.svg",
      location: "[Location]", duration: "[X days]", dates: "[Dates]", price: "[Price on request]",
      summary: "Daily practice, meditation and mindful walks surrounded by mountain air and stillness."
    },
    {
      id: "forest-retreat", title: "Forest Meditation Retreat",
      image: "assets/images/retreat-forest.svg",
      location: "[Location]", duration: "[X days]", dates: "[Dates]", price: "[Price on request]",
      summary: "A quiet retreat in nature focused on meditation, pranayama and rest."
    },
    {
      id: "lakeside-retreat", title: "Lakeside Wellness Weekend",
      image: "assets/images/retreat-lakeside.svg",
      location: "[Location]", duration: "[X days]", dates: "[Dates]", price: "[Price on request]",
      summary: "A restorative weekend of gentle yoga, sattvic meals and lakeside reflection."
    }
  ],

  /* ---------------- Events & workshops ---------------- */
  events: [
    {
      id: "yoga-day", type: "Celebration", title: "International Yoga Day Celebration",
      image: "assets/images/event-yoga-day.svg", date: "21 June", time: "[Time]", location: "[Venue]",
      summary: "A community practice open to everyone, celebrating yoga together."
    },
    {
      id: "pranayama-workshop", type: "Workshop", title: "Pranayama Foundations Workshop",
      image: "assets/images/event-workshop.svg", date: "[Date]", time: "[Time]", location: "Shree Samaj Yog Kendra",
      summary: "Learn core breathing techniques step by step, with time for questions."
    },
    {
      id: "full-moon-meditation", type: "Meditation", title: "Full Moon Group Meditation",
      image: "assets/images/event-meditation.svg", date: "[Date]", time: "[Time]", location: "Shree Samaj Yog Kendra",
      summary: "An evening of guided meditation, chanting and stillness."
    },
    {
      id: "yoga-shivir", type: "Community", title: "Community Yoga Shivir",
      image: "assets/images/event-community.svg", date: "[Date]", time: "[Time]", location: "[Venue]",
      summary: "A multi-day open camp bringing traditional yoga to the wider community."
    }
  ],

  /* ---------------- Testimonials (PLACEHOLDERS) ---------------- */
  testimonials: [
    { quote: "[Placeholder testimonial] Replace this with a real review from a student describing their experience at the kendra.", name: "[Student name]", detail: "[Program attended]" },
    { quote: "[Placeholder testimonial] Real reviews build trust — ask students for a sentence or two about how the practice has helped them.", name: "[Student name]", detail: "[Program attended]" },
    { quote: "[Placeholder testimonial] Add a review from a retreat or workshop participant here once it is available.", name: "[Student name]", detail: "[Program attended]" }
  ],

  /* ---------------- Gallery ---------------- */
  gallery: [
    { src: "assets/images/gallery-01.svg", category: "yoga", caption: "Morning practice" },
    { src: "assets/images/gallery-02.svg", category: "meditation", caption: "Evening meditation" },
    { src: "assets/images/gallery-03.svg", category: "retreats", caption: "Practice in the forest" },
    { src: "assets/images/gallery-04.svg", category: "yoga", caption: "Studio session" },
    { src: "assets/images/gallery-05.svg", category: "meditation", caption: "Stillness" },
    { src: "assets/images/gallery-06.svg", category: "retreats", caption: "Mountain retreat" },
    { src: "assets/images/gallery-07.svg", category: "retreats", caption: "Lakeside reflection" },
    { src: "assets/images/gallery-08.svg", category: "community", caption: "Community gathering" },
    { src: "assets/images/gallery-09.svg", category: "meditation", caption: "Breathwork" },
    { src: "assets/images/gallery-10.svg", category: "yoga", caption: "Triangle pose" },
    { src: "assets/images/gallery-11.svg", category: "events", caption: "Workshop" },
    { src: "assets/images/gallery-12.svg", category: "events", caption: "Full moon meditation" },
    { src: "assets/images/event-community.svg", category: "community", caption: "Yoga shivir" },
    { src: "assets/images/event-yoga-day.svg", category: "events", caption: "International Yoga Day" }
  ],

  /* ---------------- Blog posts (original placeholder content) ---------------- */
  posts: [
    {
      slug: "benefits-of-daily-yoga", featured: true,
      title: "The Benefits of Daily Yoga",
      category: "Yoga Practice", date: "[Publish date]", readTime: "5 min read",
      image: "assets/images/blog-daily-yoga.svg",
      excerpt: "Even a short daily practice can change how you move, breathe and feel. Here is why consistency matters more than intensity.",
      body: [
        "Many people imagine that yoga only works if you practise for an hour or more. In reality, a short daily practice — even fifteen or twenty minutes — often brings more lasting change than one long session a week.",
        { h: "Your body learns through repetition" },
        "Flexibility, balance and strength all respond to regular, gentle effort. When you return to the mat each day, the body begins to remember postures, and movements that felt awkward slowly become natural.",
        { h: "A steadier mind" },
        "A daily practice gives the mind a reliable pause. The simple act of arriving on the mat, breathing and moving with attention becomes an anchor in a busy day.",
        { h: "How to begin" },
        "Choose a time you can keep — early morning works well for many people. Start with a few rounds of Surya Namaskar, a handful of standing postures, and a few minutes of quiet breathing. Keep it simple, and let the habit grow."
      ]
    },
    {
      slug: "importance-of-meditation",
      title: "Why Meditation Matters",
      category: "Meditation", date: "[Publish date]", readTime: "4 min read",
      image: "assets/images/blog-meditation.svg",
      excerpt: "Meditation is not about emptying the mind. It is about learning to rest your attention — and that skill changes everything.",
      body: [
        "Meditation is one of the oldest practices in the yogic tradition, and one of the most misunderstood. It is not about stopping thoughts, but about changing your relationship with them.",
        { h: "Training attention" },
        "Each time you notice your mind has wandered and gently bring it back, you strengthen your ability to focus. This is the core of the practice.",
        { h: "Starting small" },
        "Sit comfortably, close your eyes and follow the natural breath for five minutes. When thoughts arise, acknowledge them and return to the breath. Over time, extend the duration gradually."
      ]
    },
    {
      slug: "introduction-to-pranayama",
      title: "An Introduction to Pranayama",
      category: "Breathwork", date: "[Publish date]", readTime: "6 min read",
      image: "assets/images/blog-pranayama.svg",
      excerpt: "The breath is the bridge between body and mind. Learn what pranayama is and how to begin safely.",
      body: [
        "Pranayama is the practice of conscious breath regulation. In yoga philosophy, prana is the vital energy that sustains life, and the breath is its most direct expression.",
        { h: "Common techniques" },
        "Beginners often start with Anulom Vilom (alternate nostril breathing), Bhramari (humming bee breath) and simple deep belly breathing. Each has a distinct effect, from calming to energising.",
        { h: "Practise with care" },
        "Pranayama should be learned gradually and under the guidance of an experienced teacher. Never force the breath, and stop if you feel dizzy or uncomfortable. Anyone with a medical condition should consult a doctor first."
      ]
    },
    {
      slug: "yoga-for-stress-management",
      title: "Yoga for Stress Management",
      category: "Wellness", date: "[Publish date]", readTime: "5 min read",
      image: "assets/images/blog-stress.svg",
      excerpt: "Simple postures and breathing practices that help you unwind after a demanding day.",
      body: [
        "Stress is a natural response, but when it becomes constant it affects sleep, mood and health. Yoga offers practical tools to help the body shift out of a stressed state.",
        { h: "Slow down the breath" },
        "Lengthening the exhale is one of the quickest ways to relax. Try breathing in for a count of four and out for a count of six, for a few minutes.",
        { h: "Restful postures" },
        "Child's pose, legs up the wall, and a long Shavasana help release tension stored in the body. Hold each for several breaths and let the floor support you."
      ]
    },
    {
      slug: "traditional-yoga-practices",
      title: "Traditional Yoga Practices",
      category: "Philosophy", date: "[Publish date]", readTime: "7 min read",
      image: "assets/images/blog-traditional.svg",
      excerpt: "Yoga is far more than postures. A look at the eight limbs and the traditional roots of the practice.",
      body: [
        "Classical yoga, as described in Patanjali's Yoga Sutras, is a complete path of eight limbs — Ashtanga — of which physical postures are only one part.",
        { h: "The eight limbs" },
        "Yama (ethical restraints), Niyama (personal observances), Asana (posture), Pranayama (breath), Pratyahara (withdrawal of the senses), Dharana (concentration), Dhyana (meditation) and Samadhi (absorption).",
        { h: "Bringing tradition into daily life" },
        "Traditional practice invites us to carry the values of the mat — kindness, honesty, discipline and contentment — into our relationships and everyday choices."
      ]
    },
    {
      slug: "healthy-lifestyle-and-mindfulness",
      title: "Healthy Lifestyle and Mindfulness",
      category: "Wellness", date: "[Publish date]", readTime: "4 min read",
      image: "assets/images/blog-mindfulness.svg",
      excerpt: "Small, mindful choices — in how you eat, rest and move — add up to a healthier, calmer life.",
      body: [
        "Wellness is built from everyday habits. Mindfulness simply means bringing full attention to what you are doing, and it can transform ordinary routines.",
        { h: "Mindful eating" },
        "Eat slowly, without screens, and notice the taste and texture of your food. You will often find you enjoy it more and feel satisfied sooner.",
        { h: "Rest and rhythm" },
        "Regular sleep and wake times, time outdoors and short pauses during the day help the body find a natural rhythm."
      ]
    }
  ]
};
