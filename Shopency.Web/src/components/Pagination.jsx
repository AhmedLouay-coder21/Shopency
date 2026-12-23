import styled from "styled-components";

const PaginationNav = styled.nav`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.75rem;
  margin: 2rem auto 3rem;
  padding: 0.75rem 2rem;
  border-radius: 8px;

  button {
    padding: 0.4rem 0.25rem;
    border: 0;
    border-bottom: 2px solid transparent;
    background: none;
    color: #fff;
    font-family: inherit;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
  }

  button:hover:not(:disabled) {
    color: rgb(247, 57, 197);
    text-shadow:
      rgb(247, 57, 197) 0px 0px 6px,
      rgb(247, 57, 197) 0px 0px 14px;
  }

  button[aria-current="page"] {
    color: rgb(247, 57, 197);
    text-shadow:
      rgb(247, 57, 197) 0px 0px 6px,
      rgb(247, 57, 197) 0px 0px 14px;
    border-bottom-color: rgb(247, 57, 197);
  }

  button:disabled {
    opacity: 0.3;
    cursor: default;
  }
  @media (max-width: 480px) {
    gap: 0.75rem;
    padding: 0.5rem 0.75rem;
    flex-wrap: wrap;
  }
`;

function Pagination({ currentPage, totalPages, onPageChange, label }) {
  if (totalPages <= 1) return null;

  return (
    <PaginationNav aria-label={label}>
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Previous
      </button>

      {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
        <button
          type="button"
          key={page}
          onClick={() => onPageChange(page)}
          aria-current={page === currentPage ? "page" : undefined}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </button>
    </PaginationNav>
  );
}

export default Pagination;
