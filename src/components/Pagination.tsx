import type { PaginationProps } from "../types/basic";

function Pagination({page,handler}: PaginationProps){
    console.log('paginations rendered');
    return (
        <>
            <div className="pagination-links">
                <button className={page === 0 ? "pagination-link active" : "pagination-link"} onClick={handler} id="0">1</button>
                <button className={page === 1 ? "pagination-link active" : "pagination-link"} onClick={handler} id="1">2</button>
                <button className={page === 2 ? "pagination-link active" : "pagination-link"} onClick={handler} id="2">3</button>
                <button className={page === 3 ? "pagination-link active" : "pagination-link"} onClick={handler} id="3">4</button>
                <button className={page === 4 ? "pagination-link active" : "pagination-link"} onClick={handler} id="4">5</button>
            </div>
        </>
    )
}
export default Pagination;