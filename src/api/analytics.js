export const fetchAdmissionsAnalytics = async () => {
    try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mockResponseData = {
            data: {
                totals: {
                    totalApplicants: 1250,
                    verifiedApplicants: 890,
                    rejectedApplicants: 360
                },
                programStats: [
                    { program: "Mechatronics", count: 520 },
                    { program: "Mechanical", count: 280 },
                    { program: "Civil", count: 250 },
                    { program: "Electrical", count: 200 }
                ],
                trends: [
                    { date: "2026-01-15", applications: 120 },
                    { date: "2026-01-28", applications: 150 },
                    { date: "2026-02-10", applications: 210 },
                    { date: "2026-02-14", applications: 180 },
                    { date: "2026-02-25", applications: 140 },
                    { date: "2026-03-01", applications: 260 },
                    { date: "2026-03-07", applications: 190 }
                ]
            }
        };
        return mockResponseData;
    } catch (error) {
        console.error("Error fetching analytics data:", error);
        throw error;
    }
};
