
const MetricCard = ({ title, count }) => {
    let textColorClass = 'text-slate-800';
    if (count > 1000) {
        textColorClass = 'text-red-500';
    } else if (count > 500) {
        textColorClass = 'text-orange-500';
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h3 className="text-sm font-medium text-slate-500 mb-2">{title}</h3>
            <p className={`text-3xl font-bold ${textColorClass}`}>
                {count.toLocaleString()}
            </p>
        </div>
    );
};

export default MetricCard;
