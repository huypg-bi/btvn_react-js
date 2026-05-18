export default function StudentTable({ student }) {
    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Score</th>
                    <th>Class</th>
                </tr>
            </thead>

            <tbody>
                {student.map((stu) => (
                    <tr key={stu.id}>
                        <td>{stu.id}</td>
                        <td>{stu.name}</td>
                        <td>{stu.score}</td>
                        <td>{stu.class}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}