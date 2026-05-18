import { useMemo, useState } from "react"
import { students } from "../data/student";
import StudentTable from "./StudentTable";
import Pagination from "./Pagination";

export default function StudentRanking() {
    const [filterClass, setFilterClass] = useState("");
    const [showOnlyPassed, setShowOnlyPassed] = useState(false);
    const [sortOrder, setSortOrder] = useState('asc');
    const [page, setPage] = useState(1);

    const result = useMemo(() => {
        let data = [...students];

        if (filterClass) {
            data = data.filter(
                (s) => s.class === filterClass
            );
        }

        if (showOnlyPassed) {
            data = data.filter(
                (s) => s.passed === filterClass
            )
        }

        data.sort((a, b) =>
            sortOrder === 'asc'
                ? a.score - b.score
                : b.score - a.score
        )

        return data;
    }, [filterClass, showOnlyPassed, sortOrder])

    const per_page = 10;

    const start = (page - 1) * per_page;
    const currentStudent = result.slice(start, start + per_page);
    const totalPage = Math.ceil(result.length / per_page);

    return (
        <>
            <StudentTable student={currentStudent} />

            <Pagination
                page={page}
                totalPages={totalPage}
                setPage={setPage}
            />
        </>
    )
}
