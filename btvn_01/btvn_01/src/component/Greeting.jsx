function Greeting() {
    const today = new Date().toLocaleDateString(('vi-VN'));

    return (
        <>
            <h1>Xin chào, React!</h1>
            <p>{today}</p>
        </>
    )
}

export default Greeting;