
const User = require('../models/User');
const Report = require('../models/Report');

// GET /api/admin/dashboard
// Only administrators can access this summary.
exports.getDashboard = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalReports,
      lostPets,
      foundPets,
      recentReports
    ] = await Promise.all([
      User.countDocuments(),
      Report.countDocuments(),
      Report.countDocuments({ reportType: 'Lost' }),
      Report.countDocuments({ reportType: 'Found' }),
      Report.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('user', 'firstName lastName')
    ]);

    res.json({
      stats: {
        totalUsers,
        totalReports,
        lostPets,
        foundPets
      },

      recentReports: recentReports.map((report) => ({
        _id: report._id,
        petName: report.petName,
        petType: report.petType,
        reportType: report.reportType,
        location: report.location,

        // Include the uploaded pet image URL
        photoUrl: report.photoUrl,

        ownerName: report.user
          ? `${report.user.firstName} ${report.user.lastName}`
          : 'Pet owner'
      }))
    });

  } catch (error) {
    next(error);
  }
};
