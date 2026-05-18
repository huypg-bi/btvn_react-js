export default function Pagination({ page, totalPage, setPage }) {
    return (
        <>
            <button
                disabled={page === 1}
                onClick={() =>
                    setPage((pre) => pre - 1)}
            >
                Prev
            </button>

            <span>
                {page} / {totalPage}
            </span>

            <button
                disabled={page === totalPage}
                onClick={() =>
                    setPage((pre) => pre + 1)}
            >
                Next
            </button>
        </>
    )
}