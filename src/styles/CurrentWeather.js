import styled from "styled-components";

const Wrapper = styled.article`
  display: flex;
  flex-direction: column;
  width: var(--fixed-width);
  max-width: 90vw;
  margin: 1rem 0;
  gap: 1px;
  .current-title {
    display: flex;
    justify-content: space-between;
    background-color: white;
    padding: 1rem;
    border-top-right-radius: var(--borderRadius);
    border-top-left-radius: var(--borderRadius);
  }
  .time {
    font-weight: 500;
  }
  .current-summary {
    display: flex;
    justify-content: space-between;
    flex-direction: row;
    align-items: center;
    background-color: white;
    gap: 10px;
    padding: 1rem;
    border-bottom-right-radius: var(--borderRadius);
    border-bottom-left-radius: var(--borderRadius);
    box-shadow: var(--shadow-1);
  }
  .temps-icon-description {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-bottom: 2rem;
    gap: 2.5rem;
  }
  .temps-icon {
    display: flex;
    align-items: center;
    gap: 7px;
  }

  img {
    width: 6rem;
    height: 6rem;
  }

  .temps {
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 4px;
  }

  .temp {
    font-size: 2.5rem;
    font-weight: 700;
  }

  .description {
    margin-left: 10px;
    h3 {
      font-weight: 700;
      margin-bottom: 10px;
    }
    div {
      display: flex;
      align-items: center;
      h5 {
        text-transform: uppercase;
        display: flex;
        align-items: center;
        font-weight: 700;
      }

      svg {
        font-size: 1.2rem;
        margin-top: 1px;
      }
    }
  }

  .wind-aqi {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    min-width: 50%;
    height: 80%;

    div {
      display: flex;
      justify-content: space-between;
      width: 100%;
      padding: 1.2rem 0;
      border-bottom: 0.2px solid var(--grey-200);
      margin: 0;
      span {
        font-weight: 700;
      }
      &:last-child {
        border-bottom: none;
      }
    }
  }

  @media (max-width: 768px) {
    img {
      width: 3rem;
      height: 3rem;
    }
    .temp {
      font-size: 1.5rem;
      font-weight: 700;
    }
    .realfeel {
      font-size: 1rem;

      
    }
  }
`;

export default Wrapper;
