import PropTypes from "prop-types";

export default function FilterBar({ options, selected, onSelect }) {
    return (
        <div>
            {options.map((opt) => (
                <button
                    key={opt}
                    onClick={() => onSelect(opt)}
                    style={{
                        fontWeight: selected === opt ? "bold" : "normal",
                    }}
                >
                    {opt}
                </button>
            ))}
        </div>
    );
}

FilterBar.propTypes = {
    options: PropTypes.arrayOf(PropTypes.string).isRequired,
    selected: PropTypes.string.isRequired,
    onSelect: PropTypes.func.isRequired,
};
