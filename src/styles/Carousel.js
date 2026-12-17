import styled from "styled-components";
const Wrapper = styled.article`
  display: flex;
  flex-direction: column;
  width: var(--fixed-width);
  max-width: 90vw;
  margin: 1rem 0;
  gap: 1px;

  .hourly-title {
    display: flex;
    justify-content: space-between;
    background-color: var(--white);
    padding: 1rem;
    border-top-right-radius: var(--borderRadius);
    border-top-left-radius: var(--borderRadius);
  }
  button {
    border: none;
    color: white;
    background-color: var(--grey-400);
    width: 2rem;
    font-size: 1.1rem;

    cursor: pointer;
    &:disabled {
      background-color: var(--grey-200);
    }
  }

  .carousel {
    display: grid;
    grid-template-columns: auto 1fr auto;
    background-color: var(--white);
    overflow: hidden;
    border-bottom-right-radius: var(--borderRadius);
    border-bottom-left-radius: var(--borderRadius);
  }
  .hourly-data {
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 0 1.3rem;
    min-width: 0;
    overflow: hidden;
  }
  .each-hour {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 1.3rem 0;
    align-items: center;
    flex: 0 0 70px;
    h4 {
      font-weight: 700;
    }
  }
  .temp {
    margin-bottom: 0.8rem;
    font-weight: 600;
    font-size: 1.3rem;
    display: flex;
    align-items: center;
    h3 {
      font-weight: 700;
    }
    small {
      font-size: 0.8rem;
      line-height: 0.5;
    }
  }
  .precipitation {
    display: flex;
    justify-content: center;
    align-items: center;
    display: flex;
    align-items: center;
    svg {
      color: #455eeec9;
    }
    p {
      color: var(--grey-500);
    }
  }

  a {
    transition: var(--transition-2);

    &:hover {
      background-color: var(--grey-200);
    }
  }
`;
export default Wrapper;
