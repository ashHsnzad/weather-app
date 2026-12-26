import styled from "styled-components";
const Wrapper = styled.article`
  display: flex;
  flex-direction: column;
  width: var(--fixed-width);
  background-color: var(--white);
  padding: 1rem 1rem;
  max-width: 90vw;
  gap: 2rem;
  box-shadow: var(--shadow-2);
  .summary {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
  }
  .date-overall {
    display: flex;
    justify-content: space-between;
    width: 30%;
    align-items: center;
  }
  .date {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 3px;

    h5 {
      font-weight: 600;
      text-transform: uppercase;
    }
  }
  .overall {
    width: 50%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    img {
      width: 70px;
    }
  }
  .high-low {
    display: flex;
    align-items: baseline;
    h2 {
      font-weight: 700;
    }
    h4 {
      color: var(--grey-500);
    }
  }

  .precipitation {
    margin: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    span {
      display: flex;
      align-items: center;
      font-size: 1rem;
      color: var(--grey-500);
    }
    img {
      width: 30px;
    }
  }

  h3 {
    font-weight: 600;
  }

  .alert {
    display: flex;
    flex-direction: column;
    border: 1px solid var(--grey-300);
    border-radius: 6px;
    padding: 0.4rem 0.8rem;
    gap: 0.7rem;
    margin-top: 1rem;
  }
  .alert-title {
    display: flex;
    align-items: center;
    gap: 0.3rem;
    padding-bottom: 0.2rem;
    border-bottom: 1px solid var(--grey-200);
    svg {
      color: #bd1c11;
      font-size: 1.4rem;
    }
  }
  .alert-type h5 {
    font-weight: 700;
    margin-bottom: 0.2rem;
  }
  .alert-duration {
    margin-bottom: 0.3rem;
  }
  .data-table {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-top: 0.3rem;
  }

  .data-table div {
    display: flex;
    justify-content: space-between;
    border-bottom: 1px solid var(--grey-200);
    padding-bottom: 1rem;

    :last-child {
      font-weight: 700;
      text-transform: lowercase;
      small {
        font-size: 10px;
      }
    }
  }
  .data-table :last-child {
    border: none;
  }

  @media (max-width: 768px) {
    .date-overall {
      width: 50%;
    }
    .overall {
      width: 66%;
      flex-shrink: 1;
      img {
        width: 40px;
      }
    }
    .high-low {
      width: 50%;
      h2 {
        font-weight: 700;
        font-size: 1.3rem;
      }
    }
  }
`;
export default Wrapper;
