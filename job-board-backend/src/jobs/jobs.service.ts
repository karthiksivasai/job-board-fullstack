import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateJobDto } from './dto/create-job.dto';
import { JobQueryDto } from './dto/job-query.dto';

@Injectable()
export class JobsService {
  private jobs: any[] = [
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

  constructor() {}

  async create(createJobDto: CreateJobDto) {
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

  async findAll(query: JobQueryDto) {
    const {
      search,
      location,
      jobType,
      salaryMin,
      salaryMax,
      page = 1,
      limit = 10,
    } = query;

    let filteredJobs = [...this.jobs];

    // Search filter
    if (search) {
      const searchLower = search.toLowerCase();
      filteredJobs = filteredJobs.filter(job =>
        job.title.toLowerCase().includes(searchLower) ||
        job.company.toLowerCase().includes(searchLower) ||
        job.description.toLowerCase().includes(searchLower)
      );
    }

    // Location filter
    if (location) {
      filteredJobs = filteredJobs.filter(job => job.location === location);
    }

    // Job type filter
    if (jobType) {
      filteredJobs = filteredJobs.filter(job => job.jobType === jobType);
    }

    // Salary range filter
    if (salaryMin !== undefined) {
      filteredJobs = filteredJobs.filter(job => job.salaryMax >= salaryMin);
    }
    
    if (salaryMax !== undefined) {
      filteredJobs = filteredJobs.filter(job => job.salaryMin <= salaryMax);
    }

    // Sort by creation date (newest first)
    filteredJobs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    // Pagination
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

  async findOne(id: string) {
    const job = this.jobs.find(job => job.id === id);

    if (!job) {
      throw new NotFoundException(`Job with ID ${id} not found`);
    }

    return job;
  }

  async remove(id: string) {
    const jobIndex = this.jobs.findIndex(job => job.id === id);
    
    if (jobIndex === -1) {
      throw new NotFoundException(`Job with ID ${id} not found`);
    }

    const job = this.jobs[jobIndex];
    this.jobs.splice(jobIndex, 1);

    return job;
  }
}
