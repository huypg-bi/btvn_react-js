import PropTypes from "prop-types";

export default function StatCard({ label, value, unit = "", trend = "neutral" }) {
    const color =
        trend === "up" ? "green" : trend === "down" ? "red" : "gray";

    return (
        <div style={{ border: "1px solid #ccc", padding: 10 }}>
            <h4>{label}</h4>
            <p>
                {value} {unit}
            </p>
            <span style={{ color }}>{trend}</span>
        </div>
    );
}

StatCard.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.number.isRequired,
    unit: PropTypes.string,
    trend: PropTypes.oneOf(["up", "down", "neutral"]),
};

