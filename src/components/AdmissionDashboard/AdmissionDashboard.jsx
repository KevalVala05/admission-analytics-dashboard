import { useState, useEffect, useMemo } from 'react';
import { fetchAdmissionsAnalytics } from '../../api/analytics';
import { useLoading } from '../../contexts/LoadingContext';
import MetricCard from '../MetricCard/MetricCard';
import Loading from '../shared/Loading';
import NoDataAvailable from '../shared/NoDataAvailable';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line
} from 'recharts';

const AdmissionDashboard = () => {
    const [data, setData] = useState(null);
    const { loading, setLoading } = useLoading();
    const [dateRange, setDateRange] = useState({ from: '', to: '' });

    const loadDashboardData = async () => {
        setLoading(true);
        try {
            const response = await fetchAdmissionsAnalytics();
            setData(response.data);
        } catch (error) {
            console.error('Failed to load admission analytics', error);
            setData(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDashboardData();
    }, []);

    const filteredTrends = useMemo(() => {
        if (!data?.trends) {
            return [];
        }
        return data.trends.filter((item) => {
            let isDateWithinRange = true;
            if (dateRange.from) {
                isDateWithinRange = isDateWithinRange && item.date >= dateRange.from;
            }
            if (dateRange.to) {
                isDateWithinRange = isDateWithinRange && item.date <= dateRange.to;
            }
            return isDateWithinRange;
        });
    }, [data?.trends, dateRange.from, dateRange.to]);

    if (loading) {
        return <Loading />;
    }

    if (!data) {
        return <NoDataAvailable />;
    }

    const { totals, programStats } = data;

    return (
        <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <h1 className="text-2xl font-bold text-slate-800">Admission Analytics</h1>
                    <button
                        onClick={loadDashboardData}
                        className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition-colors cursor-pointer"
                    >
                        Refresh
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <MetricCard title="Total Applicants" count={totals.totalApplicants} />
                    <MetricCard title="Verified Applicants" count={totals.verifiedApplicants} />
                    <MetricCard title="Rejected Applicants" count={totals.rejectedApplicants} />
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                        <h2 className="text-lg font-semibold text-slate-800 mb-6">Applications per Program</h2>
                        <div className="h-80 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={programStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                    <XAxis dataKey="program" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                                    <Tooltip
                                        cursor={{ fill: '#f1f5f9' }}
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={50} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                            <h2 className="text-lg font-semibold text-slate-800">Application Trend</h2>
                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                <input
                                    type="date"
                                    value={dateRange.from}
                                    onChange={(e) => setDateRange(prev => ({ ...prev, from: e.target.value }))}
                                    className="w-full sm:w-auto flex-1 min-w-0 border border-slate-300 rounded-md px-2 sm:px-3 py-1.5 text-xs sm:text-sm text-slate-700 outline-none focus:border-blue-500"
                                />
                                <span className="text-slate-400 text-sm shrink-0">to</span>
                                <input
                                    type="date"
                                    value={dateRange.to}
                                    onChange={(e) => setDateRange(prev => ({ ...prev, to: e.target.value }))}
                                    className="w-full sm:w-auto flex-1 min-w-0 border border-slate-300 rounded-md px-2 sm:px-3 py-1.5 text-xs sm:text-sm text-slate-700 outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>
                        <div className="h-80 w-full">
                            {filteredTrends.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={filteredTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                        <XAxis
                                            dataKey="date"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: '#64748b' }}
                                            tickMargin={10}
                                        />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        />
                                        <Line
                                            type="monotone"
                                            dataKey="applications"
                                            stroke="#3b82f6"
                                            strokeWidth={3}
                                            dot={{ r: 4, strokeWidth: 2 }}
                                            activeDot={{ r: 6 }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-full flex items-center justify-center text-slate-500 text-sm">
                                    No trend data found for the selected dates.
                                </div>
                            )}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AdmissionDashboard;
