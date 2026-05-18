const classes = ['10A', '10B', '11A', '11B'];

export const students = Array.from(
    { length: 500 },
    (_, i) => {
        const score = Math.floor(Math.random() * 101);

        return {
            id: i + 1,
            name: `Student ${i + 1}`,
            score,
            class: classes[Math.random() * classes.length],
            passed: score >= 50,
        };
    }
)