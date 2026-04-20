import { PrismaClient } from '../src/generated/prisma';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import bcrypt from 'bcryptjs';
import path from 'path';

const DB_PATH = `file:${path.join(process.cwd(), 'prisma', 'dev.db')}`;
const adapter = new PrismaBetterSqlite3({ url: DB_PATH });
const prisma = new PrismaClient({ adapter } as ConstructorParameters<typeof PrismaClient>[0]);

async function main() {
  console.log('Seeding database...');

  // Create coordinator
  const coordPassword = await bcrypt.hash('coord123', 10);
  const coordinator = await prisma.user.upsert({
    where: { email: 'coordinator@demo.com' },
    update: {},
    create: {
      name: 'Priya Sharma',
      email: 'coordinator@demo.com',
      password: coordPassword,
      role: 'COORDINATOR',
      skills: JSON.stringify(['Event Management', 'Leadership', 'Community Outreach']),
      location: 'Bangalore, India',
      verified: true,
      trustScore: 90,
    },
  });

  // Create volunteers
  const volPassword = await bcrypt.hash('vol123', 10);
  const volunteers = await Promise.all([
    prisma.user.upsert({
      where: { email: 'arjun@demo.com' },
      update: {},
      create: {
        name: 'Arjun Patel',
        email: 'arjun@demo.com',
        password: volPassword,
        role: 'VOLUNTEER',
        skills: JSON.stringify(['Python', 'Machine Learning', 'Data Analysis', 'Teaching']),
        location: 'Mumbai, India',
        bio: 'Passionate ML engineer who loves giving back to the community.',
        verified: true,
        trustScore: 75,
      },
    }),
    prisma.user.upsert({
      where: { email: 'sneha@demo.com' },
      update: {},
      create: {
        name: 'Sneha Rao',
        email: 'sneha@demo.com',
        password: volPassword,
        role: 'VOLUNTEER',
        skills: JSON.stringify(['Healthcare', 'First Aid', 'Community Service', 'Hindi', 'English']),
        location: 'Hyderabad, India',
        bio: 'Medical student volunteering in healthcare outreach.',
        verified: true,
        trustScore: 80,
      },
    }),
    prisma.user.upsert({
      where: { email: 'rahul@demo.com' },
      update: {},
      create: {
        name: 'Rahul Kumar',
        email: 'rahul@demo.com',
        password: volPassword,
        role: 'VOLUNTEER',
        skills: JSON.stringify(['JavaScript', 'React', 'Teaching', 'Web Development']),
        location: 'Delhi, India',
        bio: 'Full stack developer teaching coding to underprivileged youth.',
        verified: false,
        trustScore: 60,
      },
    }),
  ]);

  // Create events
  const events = await Promise.all([
    prisma.event.upsert({
      where: { id: 'event-001' },
      update: {},
      create: {
        id: 'event-001',
        title: 'AI Literacy Workshop for Rural Schools',
        description:
          'Teach foundational AI and machine learning concepts to students in rural Karnataka schools. Volunteers will create lesson plans, conduct interactive sessions, and mentor students through hands-on projects.',
        category: 'Education',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
        time: '09:00',
        location: 'Bangalore, India',
        remote: false,
        requiredSkills: JSON.stringify(['Python', 'Machine Learning', 'Teaching', 'Data Analysis']),
        volunteersNeeded: 15,
        coordinatorId: coordinator.id,
        tags: JSON.stringify(['AI', 'Education', 'Rural', 'Youth']),
        status: 'UPCOMING',
      },
    }),
    prisma.event.upsert({
      where: { id: 'event-002' },
      update: {},
      create: {
        id: 'event-002',
        title: 'Community Health Camp',
        description:
          'Free health check-up camp providing basic medical consultations, blood pressure screening, diabetes testing, and health awareness sessions for underprivileged communities.',
        category: 'Healthcare',
        date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks from now
        time: '08:00',
        location: 'Hyderabad, India',
        remote: false,
        requiredSkills: JSON.stringify(['Healthcare', 'First Aid', 'Community Service']),
        volunteersNeeded: 20,
        coordinatorId: coordinator.id,
        tags: JSON.stringify(['Health', 'Community', 'Free', 'Medical']),
        status: 'UPCOMING',
      },
    }),
    prisma.event.upsert({
      where: { id: 'event-003' },
      update: {},
      create: {
        id: 'event-003',
        title: 'Tree Plantation Drive — Western Ghats',
        description:
          'Join our annual tree plantation drive to restore the biodiversity of the Western Ghats. We will plant 500+ native tree species and educate local communities on conservation.',
        category: 'Environment',
        date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 3 weeks
        time: '06:30',
        location: 'Coorg, Karnataka, India',
        remote: false,
        requiredSkills: JSON.stringify(['Environmental Science', 'Physical Fitness', 'Community Service']),
        volunteersNeeded: 50,
        coordinatorId: coordinator.id,
        tags: JSON.stringify(['Environment', 'Nature', 'Conservation', 'Outdoors']),
        status: 'UPCOMING',
      },
    }),
    prisma.event.upsert({
      where: { id: 'event-004' },
      update: {},
      create: {
        id: 'event-004',
        title: 'Online Coding Bootcamp for Underprivileged Youth',
        description:
          'Teach web development basics (HTML, CSS, JavaScript, React) to underprivileged youth through an online bootcamp. 8-week program with weekend sessions.',
        category: 'Education',
        date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        time: '10:00',
        location: 'Online',
        remote: true,
        requiredSkills: JSON.stringify(['JavaScript', 'React', 'Web Development', 'Teaching']),
        volunteersNeeded: 10,
        coordinatorId: coordinator.id,
        tags: JSON.stringify(['Coding', 'Remote', 'Youth', 'Technology']),
        status: 'UPCOMING',
      },
    }),
    prisma.event.upsert({
      where: { id: 'event-005' },
      update: {},
      create: {
        id: 'event-005',
        title: 'Disaster Relief — Flood Response',
        description:
          'Support flood-affected communities in Assam with relief distribution, temporary shelter setup, and emotional support. Training will be provided on Day 1.',
        category: 'Disaster Relief',
        date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
        time: '07:00',
        location: 'Guwahati, Assam, India',
        remote: false,
        requiredSkills: JSON.stringify(['First Aid', 'Physical Fitness', 'Community Service', 'Communication']),
        volunteersNeeded: 30,
        coordinatorId: coordinator.id,
        tags: JSON.stringify(['Disaster Relief', 'Urgent', 'Community']),
        status: 'UPCOMING',
      },
    }),
  ]);

  console.log(`✅ Created coordinator: coordinator@demo.com / coord123`);
  console.log(`✅ Created ${volunteers.length} volunteers (password: vol123 for all)`);
  console.log(`✅ Created ${events.length} events`);
  console.log('\nDemo credentials:');
  console.log('  Coordinator: coordinator@demo.com / coord123');
  console.log('  Volunteer:   arjun@demo.com / vol123');
  console.log('  Volunteer:   sneha@demo.com / vol123');
  console.log('  Volunteer:   rahul@demo.com / vol123');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
