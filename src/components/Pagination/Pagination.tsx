import css from './Pagination.module.css';

interface PaginationProps {
    totalPages: number;
    onPageChange: (page: number) => void;
}

export default function Pagination({
    totalPages,
    onPageChange,
}: PaginationProps) {
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <div className={css.pagination}>
            {pages.map((page) => (
                <button
                    key={page}
                    className={css.button}
                    onClick={() => onPageChange(page)}
                >
                    {page}
                </button>
            ))}
        </div>
    );
}