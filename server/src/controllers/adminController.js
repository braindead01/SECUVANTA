import { ContactInquiry } from '../models/ContactInquiry.js';
import { Project } from '../models/Project.js';
import { Service } from '../models/Service.js';

export const getStats = async (_req, res, next) => {
  try {
    const [totalInquiries, newInquiries, totalProjects, totalServices] = await Promise.all([
      ContactInquiry.countDocuments(),
      ContactInquiry.countDocuments({ status: 'New' }),
      Project.countDocuments(),
      Service.countDocuments(),
    ]);
    res.json({
      success: true,
      data: { totalInquiries, newInquiries, totalProjects, totalServices },
    });
  } catch (err) {
    next(err);
  }
};
