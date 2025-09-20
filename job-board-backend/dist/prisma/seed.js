"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Seeding database...');
    const jobs = await Promise.all([
        prisma.job.create({
            data: {
                title: 'Full Stack Developer',
                company: 'Amazon',
                location: 'mumbai',
                salaryMin: 10,
                salaryMax: 15,
                jobType: 'full-time',
                experience: '1-3',
                description: 'A user-friendly interface lets you browse stunning photos and videos. Filter destinations based on interests and travel style, and create personalized experiences.',
                logo: 'A',
                deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            },
        }),
        prisma.job.create({
            data: {
                title: 'Node Js Developer',
                company: 'Tesla',
                location: 'bangalore',
                salaryMin: 10,
                salaryMax: 15,
                jobType: 'full-time',
                experience: '1-3',
                description: 'A user-friendly interface lets you browse stunning photos and videos. Filter destinations based on interests and travel style, and create personalized experiences.',
                logo: 'T',
                deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            },
        }),
        prisma.job.create({
            data: {
                title: 'UX/UI Designer',
                company: 'Swiggy',
                location: 'delhi',
                salaryMin: 10,
                salaryMax: 15,
                jobType: 'full-time',
                experience: '1-3',
                description: 'A user-friendly interface lets you browse stunning photos and videos. Filter destinations based on interests and travel style, and create personalized experiences.',
                logo: 'S',
                deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            },
        }),
        prisma.job.create({
            data: {
                title: 'Full Stack Developer',
                company: 'Amazon',
                location: 'hyderabad',
                salaryMin: 10,
                salaryMax: 15,
                jobType: 'full-time',
                experience: '1-3',
                description: 'A user-friendly interface lets you browse stunning photos and videos. Filter destinations based on interests and travel style, and create personalized experiences.',
                logo: 'A',
                deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            },
        }),
        prisma.job.create({
            data: {
                title: 'Node Js Developer',
                company: 'Tesla',
                location: 'pune',
                salaryMin: 10,
                salaryMax: 15,
                jobType: 'full-time',
                experience: '1-3',
                description: 'A user-friendly interface lets you browse stunning photos and videos. Filter destinations based on interests and travel style, and create personalized experiences.',
                logo: 'T',
                deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            },
        }),
        prisma.job.create({
            data: {
                title: 'UX/UI Designer',
                company: 'Swiggy',
                location: 'chennai',
                salaryMin: 10,
                salaryMax: 15,
                jobType: 'full-time',
                experience: '1-3',
                description: 'A user-friendly interface lets you browse stunning photos and videos. Filter destinations based on interests and travel style, and create personalized experiences.',
                logo: 'S',
                deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            },
        }),
        prisma.job.create({
            data: {
                title: 'Full Stack Developer',
                company: 'Amazon',
                location: 'kolkata',
                salaryMin: 10,
                salaryMax: 15,
                jobType: 'full-time',
                experience: '1-3',
                description: 'A user-friendly interface lets you browse stunning photos and videos. Filter destinations based on interests and travel style, and create personalized experiences.',
                logo: 'A',
                deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            },
        }),
        prisma.job.create({
            data: {
                title: 'Node Js Developer',
                company: 'Tesla',
                location: 'mumbai',
                salaryMin: 10,
                salaryMax: 15,
                jobType: 'full-time',
                experience: '1-3',
                description: 'A user-friendly interface lets you browse stunning photos and videos. Filter destinations based on interests and travel style, and create personalized experiences.',
                logo: 'T',
                deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            },
        }),
    ]);
    console.log(`✅ Created ${jobs.length} jobs`);
}
main()
    .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map