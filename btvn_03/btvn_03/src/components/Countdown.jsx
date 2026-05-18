import useCountdown from "../hooks/useCountdown.js"

export default function Countdown() {
    const {
        seconds,
        isRunning,
        setIsRunning,
        reset,
    } = useCountdown(10);

    return (
        <>
            <h2>Countdown</h2>

            <h1>{seconds}</h1>

            {seconds === 0 && <p>Hết giờ!</p>}

            <button
                onClick={() =>
                    setIsRunning(!isRunning)
                }
            >
                {isRunning ? "Pause" : "Start"}
            </button>

            <button onClick={reset}>
                Reset
            </button>
        </>
    )
}
