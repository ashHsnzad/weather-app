import styled from "styled-components";
const Wrapper = styled.article`
  display: flex;
  flex-direction: column;
  background-color: white;
  margin-bottom: 0.5rem;
  padding: 0.5rem 0.8rem 1rem;
  cursor: pointer;
  border-radius: 3px;
  box-shadow: var(--shadow-2);
  scroll-margin-top: 5rem;

  .hour-summary {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  .left-side {
    display: flex;
    align-items: center;
    h5 {
      font-weight: 700;
    }
    img {
      width: 60px;
      margin-left: 10px;
    }
  }
  .right-side {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-right: 10px;
    color: var(--grey-700);
  }
  .rain-snow {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .rain-snow-button {
    display: flex;
    align-items: center;
    gap: 1rem;
    button {
      border: none;
      background-color: transparent;
      padding-top: 2px;
      cursor: pointer;
      color: blue;
      transition: transform 0.3s ease-in-out;
    }
    button.rotated {
      transform: rotate(180deg);
    }
  }
  .rain,
  .snow {
    display: flex;
    justify-content: space-around;
    align-items: center;
    width: 3rem;
  }
  .condition-text {
    margin: 1rem 0 1.5rem;
  }

  .each-two-cells {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  .each-cell {
    display: flex;
    justify-content: space-between;
    padding-block: 1rem;
    border-bottom: 1px solid var(--grey-300);
  }
  .each-cell h4:first-child {
    color: var(--grey-700);
  }
  .second-cell-one,
  .second-cell-two {
    border-bottom: none;
  }
  .accordion {
    display: grid;
    grid-template-rows: 0fr;
    transition: 0.3s ease-in-out;
  }
  .accordion.open {
    grid-template-rows: 1fr;
  }
  .accordion-inner {
    overflow: hidden;
  }

  .accordion .each-two-cells:last-child .each-cell {
    border-bottom: none;
  }

  @media (max-width: 768px) {
    .each-two-cells {
      display: flex;
      flex-direction: column;
      gap: 0;
    }
    .second-cell-one {
      border-bottom: 1px solid var(--grey-300);
    }
    .accordion .each-two-cells:last-child .each-cell:last-child {
      border-top: 1px solid var(--grey-300);
    }
    .left-side {
      img {
        width: 40px;
      }
      h2 {
        font-size: 1.2rem;
        font-weight: 500;
      }
    }
  }
`;

export default Wrapper;
