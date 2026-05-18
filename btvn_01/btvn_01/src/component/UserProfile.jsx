function UserProfile({ name, age, job, isPremium }) {
    return (
        <>
            <h2>Name: {name}</h2>
            <p>Tuổi: {age}</p>
            <p>Nghề: {job}</p>
            {isPremium && <span>🌟 Premium</span>}
        </>
    )
}

export default UserProfile;