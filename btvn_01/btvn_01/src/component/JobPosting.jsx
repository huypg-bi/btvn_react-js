import PropTypes from "prop-types";

export default function JobPosting({
    title,
    company,
    type,
    salary,
    skills,
    onApply,
}) {
    return (
        <div>
            <h2>{title}</h2>

            <h3>{company.name}</h3>
            <img src={company.logo} alt="logo" width="50" />

            <p>Type: {type}</p>

            {salary && (
                <p>
                    Salary: {salary.min} - {salary.max} {salary.currency}
                </p>
            )}

            {skills && (
                <ul>
                    {skills.map((skill, index) => (
                        <li key={index}>{skill}</li>
                    ))}
                </ul>
            )}

            <button onClick={onApply}>Apply</button>
        </div>
    );
}

JobPosting.propTypes = {
    title: PropTypes.string.isRequired,

    company: PropTypes.shape({
        name: PropTypes.string.isRequired,
        logo: PropTypes.string.isRequired,
    }).isRequired,

    type: PropTypes.oneOf(["fulltime", "parttime", "freelance"]),

    salary: PropTypes.shape({
        min: PropTypes.number,
        max: PropTypes.number,
        currency: PropTypes.string,
    }),

    skills: PropTypes.arrayOf(PropTypes.string),

    onApply: PropTypes.func.isRequired,
};