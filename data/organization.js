// Store charity website content here.

const organizations = {
    Rihlah initiative foundation: {
    id: "Rihlah initiative foundation",
    name: "Rihlah initiative foundation",
    slug: "rihlah-initiative-foundation",
    theme: "green-biege",
    mission: "Community education, welfare support and Da'wah outreach.",
    description: "Rihlah Initiative Foundation focuses on providing quality education, essential welfare services to underserved communities, and Da'wah outreach to spread the message of Islam.",
    heroImage: "/images/rihlah-hero.jpg",
    logo: "/images/rihlah-logo.png",
    foundedYear: 2026,
    contactEmail: "rihlahinitiativefoundation@gmail.com",
    contactPhone: "+254713630552",
    website: "https://rihlah-initiative.org",
    socialMedia: {
      instagram: "https://instagram.com/rihlahinitiative.ke",
      Tiktok: "https://tiktok.com/@rihlah_initiative"
    },
    location: {
      city: "Nairobi",
      country: "Kenya",
    },
    team: [
      {
        id: "Member 1",
        name: "Samira Saman",
        role: "Founder and Director",
        email: "samansamira8@gmail.com",
        avatar: "/images/team/member-2.jpg"
      }
    ],
    projects: [
      {
        id: "project 1 ",
        name : : "Childrens' home visits",
        description: "Bringing mentorship and support to children in need",
        status: "done",
        progress: 60,
        fundingGoal: 72000,
        fundsRaised: 25000
      },
      {
        id: "project-2",
        name: "Ramadhan Iftar Food Drive",
        description: "Providing meals for those in need during Ramadhan",
        status: "Done",
        progress: 85,
        fundingGoal: 20000,
        fundsRaised: 15000
      }
    ],
    impactStats: {
      OrphansServed: +95,
      CommunitiesReached: 2,
      fundsDisbursed: 40000
    },
    isActive: true
  },

};

export default organizations;