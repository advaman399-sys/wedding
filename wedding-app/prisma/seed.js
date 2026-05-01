const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🌸 Seeding wedding database...');

  // Wedding Details
  await prisma.weddingDetails.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      brideName: "[Bride Name]",
      groomName: "[Groom Name]",
      weddingDate: "February 14, 2025",
      mainWelcomeMessage: "With the blessings of Lord Ganesha and our beloved families, we invite you to celebrate the union of two souls, two families, and a lifetime of love.",
      brideSideWelcomeMessage: "Welcome to the bride's side of this royal celebration. Join us with love, laughter, and blessings as we celebrate our beloved daughter's wedding.",
      groomSideWelcomeMessage: "Welcome to the groom's side of this royal celebration. Join us with joy, pride, and blessings as we celebrate our beloved son's wedding.",
      blessingText: "Shree Ganeshaya Namah. May Lord Ganesha remove all obstacles from our path and bless this divine union with eternal happiness, prosperity, and love.",
      coupleStory: "Two hearts, one destiny. Their journey began with a chance meeting and blossomed into a love story written in the stars. With the grace of the divine and the blessings of their families, they now embark on the most beautiful journey of their lives — together.",
      heroImage: "",
      musicLink: "",
    }
  });

  // Side Settings
  await prisma.sideSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      brideSideLabel: "Team Bride",
      groomSideLabel: "Team Groom",
      brideSideContent: "Our beloved daughter, adorned in the finest silks and jewels, awaits to begin her new journey with love, grace, and blessings.",
      groomSideContent: "Our beloved son, standing tall with pride and joy, prepares to welcome his life partner into the family with open arms.",
      brideSideContact: JSON.stringify({ name: "Bride's Family", phone: "+91-XXXXXXXXXX", whatsapp: "+91-XXXXXXXXXX" }),
      groomSideContact: JSON.stringify({ name: "Groom's Family", phone: "+91-XXXXXXXXXX", whatsapp: "+91-XXXXXXXXXX" }),
      showBothFamilies: false,
      galleryMode: "common",
    }
  });

  // Family Details
  await prisma.familyDetails.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      brideParents: "Shri [Father's Name] & Smt. [Mother's Name]",
      groomParents: "Shri [Father's Name] & Smt. [Mother's Name]",
      brideFamily: "With immense joy and pride, the family of the bride invites you to share in their happiness and shower the couple with your blessings.",
      groomFamily: "With great joy and blessings, the family of the groom welcomes you to this auspicious occasion to celebrate the beginning of a new chapter.",
      brideFamilyMessage: "Our daughter's happiness is our greatest blessing. We welcome you all with open hearts and warm smiles.",
      groomFamilyMessage: "As our son begins this new chapter, we invite you to be part of this cherished celebration of love and togetherness.",
    }
  });

  // Events
  const events = [
    {
      title: "Ganesh Puja",
      date: "[Date]",
      time: "9:00 AM",
      venueName: "[Venue Name]",
      address: "[Full Address, City, State]",
      description: "Seeking the blessings of Lord Ganesha before the auspicious wedding celebrations begin. The remover of all obstacles blesses our union.",
      dressCode: "Traditional Indian",
      mapLink: "",
      image: "",
      displayOrder: 1,
      isVisible: true,
      visibleFor: "Both",
    },
    {
      title: "Haldi Ceremony",
      date: "[Date]",
      time: "10:00 AM",
      venueName: "[Venue Name]",
      address: "[Full Address, City, State]",
      description: "A joyful celebration filled with turmeric, laughter, music, and family blessings. The golden ceremony that brightens the couple's path.",
      dressCode: "Yellow / Floral",
      mapLink: "",
      image: "",
      displayOrder: 2,
      isVisible: true,
      visibleFor: "Both",
    },
    {
      title: "Mehendi Ceremony",
      date: "[Date]",
      time: "4:00 PM",
      venueName: "[Venue Name]",
      address: "[Full Address, City, State]",
      description: "An enchanting evening of intricate mehendi artistry, music, colors, and heartfelt celebration. The deeper the color, the deeper the love.",
      dressCode: "Green / Festive Traditional",
      mapLink: "",
      image: "",
      displayOrder: 3,
      isVisible: true,
      visibleFor: "Both",
    },
    {
      title: "Sangeet Night",
      date: "[Date]",
      time: "7:00 PM",
      venueName: "[Venue Name]",
      address: "[Full Address, City, State]",
      description: "A magical evening of dance, music, soulful performances, and grand celebration. Let the music fill your hearts and the dance tell our story.",
      dressCode: "Royal Ethnic / Indo-Western",
      mapLink: "",
      image: "",
      displayOrder: 4,
      isVisible: true,
      visibleFor: "Both",
    },
    {
      title: "Wedding Ceremony",
      date: "[Date]",
      time: "11:00 AM",
      venueName: "[Venue Name]",
      address: "[Full Address, City, State]",
      description: "The sacred wedding ceremony where two souls unite under the holy fire with the blessings of family, friends, and the divine gods.",
      dressCode: "Traditional Royal Indian",
      mapLink: "",
      image: "",
      displayOrder: 5,
      isVisible: true,
      visibleFor: "Both",
    },
    {
      title: "Grand Reception",
      date: "[Date]",
      time: "7:00 PM",
      venueName: "[Venue Name]",
      address: "[Full Address, City, State]",
      description: "A grand and glittering celebration to bless the newly married couple as they begin their beautiful journey together. Join us for an evening of joy!",
      dressCode: "Formal / Royal Traditional",
      mapLink: "",
      image: "",
      displayOrder: 6,
      isVisible: true,
      visibleFor: "Both",
    },
  ];

  for (const event of events) {
    await prisma.event.create({ data: event });
  }

  console.log('✅ Database seeded successfully!');
  console.log('🔐 Admin credentials: Set ADMIN_EMAIL and ADMIN_PASSWORD in your .env file');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
