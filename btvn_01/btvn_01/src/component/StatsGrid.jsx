import StatCard from "./StatCard.jsx";
import PropTypes from "prop-types";

export default function StatsGrid({ stats }) {
    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }}>
            {stats.map((stat, index) => (
                <StatCard key={index} {...stat} />
            ))}
        </div>
    );
}

StatsGrid.propTypes = {
    stats: PropTypes.arrayOf(PropTypes.object).isRequired,
};