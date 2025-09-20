"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobsService = void 0;
const common_1 = require("@nestjs/common");
let JobsService = class JobsService {
    jobs = [
        {
            id: '1',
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
            createdAt: new Date(),
            updatedAt: new Date(),
        },
        {
            id: '2',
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
            createdAt: new Date(),
            updatedAt: new Date(),
        },
        {
            id: '3',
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
            createdAt: new Date(),
            updatedAt: new Date(),
        },
        {
            id: '4',
            title: 'React Developer',
            company: 'Google',
            location: 'hyderabad',
            salaryMin: 8,
            salaryMax: 12,
            jobType: 'full-time',
            experience: '2-4',
            description: 'Build modern web applications using React and TypeScript. Work with a talented team on cutting-edge projects.',
            logo: 'G',
            deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            createdAt: new Date(),
            updatedAt: new Date(),
        },
        {
            id: '5',
            title: 'Python Developer',
            company: 'Netflix',
            location: 'pune',
            salaryMin: 12,
            salaryMax: 18,
            jobType: 'full-time',
            experience: '3-5',
            description: 'Develop scalable backend services and data processing pipelines for our streaming platform.',
            logo: 'N',
            deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            createdAt: new Date(),
            updatedAt: new Date(),
        },
    ];
    constructor() { }
    async create(createJobDto) {
        const job = {
            id: Date.now().toString(),
            ...createJobDto,
            deadline: new Date(createJobDto.deadline),
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        this.jobs.push(job);
        return job;
    }
    async findAll(query) {
        const { search, location, jobType, salaryMin, salaryMax, page = 1, limit = 10, } = query;
        let filteredJobs = [...this.jobs];
        if (search) {
            const searchLower = search.toLowerCase();
            filteredJobs = filteredJobs.filter(job => job.title.toLowerCase().includes(searchLower) ||
                job.company.toLowerCase().includes(searchLower) ||
                job.description.toLowerCase().includes(searchLower));
        }
        if (location) {
            filteredJobs = filteredJobs.filter(job => job.location === location);
        }
        if (jobType) {
            filteredJobs = filteredJobs.filter(job => job.jobType === jobType);
        }
        if (salaryMin !== undefined) {
            filteredJobs = filteredJobs.filter(job => job.salaryMax >= salaryMin);
        }
        if (salaryMax !== undefined) {
            filteredJobs = filteredJobs.filter(job => job.salaryMin <= salaryMax);
        }
        filteredJobs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        const skip = (page - 1) * limit;
        const paginatedJobs = filteredJobs.slice(skip, skip + limit);
        return {
            jobs: paginatedJobs,
            pagination: {
                page,
                limit,
                total: filteredJobs.length,
                pages: Math.ceil(filteredJobs.length / limit),
            },
        };
    }
    async findOne(id) {
        const job = this.jobs.find(job => job.id === id);
        if (!job) {
            throw new common_1.NotFoundException(`Job with ID ${id} not found`);
        }
        return job;
    }
    async remove(id) {
        const jobIndex = this.jobs.findIndex(job => job.id === id);
        if (jobIndex === -1) {
            throw new common_1.NotFoundException(`Job with ID ${id} not found`);
        }
        const job = this.jobs[jobIndex];
        this.jobs.splice(jobIndex, 1);
        return job;
    }
};
exports.JobsService = JobsService;
exports.JobsService = JobsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], JobsService);
//# sourceMappingURL=jobs.service.js.map