import { JobsService } from './jobs.service';
import { CreateJobDto } from './dto/create-job.dto';
import { JobQueryDto } from './dto/job-query.dto';
export declare class JobsController {
    private readonly jobsService;
    constructor(jobsService: JobsService);
    create(createJobDto: CreateJobDto): Promise<{
        deadline: Date;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        company: string;
        location: string;
        salaryMin: number;
        salaryMax: number;
        jobType: string;
        experience: string;
        description: string;
        logo?: string;
        id: string;
    }>;
    findAll(query: JobQueryDto): Promise<{
        jobs: any[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            pages: number;
        };
    }>;
    findOne(id: string): Promise<any>;
    remove(id: string): Promise<any>;
}
