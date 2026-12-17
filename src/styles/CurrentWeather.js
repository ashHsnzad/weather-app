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
    /* height: 14rem; */
    justify-content: space-between;
    flex-direction: row;
    align-items: center;
    background-color: white;
    padding: 1rem;
    border-bottom-right-radius: var(--borderRadius);
    border-bottom-left-radius: var(--borderRadius);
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
  }

  img {
    width: 6rem;
    height: 6rem;
  }

  .temps {
    display: flex;
    flex-direction: column;
    align-items: start;
  }

  .temp {
    display: flex;
    justify-content: center;
    align-items: center;
    h1 {
      font-size: 3rem;
      font-weight: 700;
    }
    .degree {
      justify-content: space-evenly;
      height: 100%;
      margin-left: 0;
      sup {
        line-height: 1.3;
        font-size: 1.2rem;
        font-weight: 700;
      }
      small {
        line-height: 1;
        font-size: 1rem;
      }
    }
  }
  .reelfeel {
    display: flex;
    align-items: center;
    .degree {
      sup {
        line-height: 0.6rem;
      }
      small {
        line-height: 0.3rem;
        font-size: 10px;
      }
    }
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
      width: 4rem;
      height: 4rem;
    }
  }
`;

export default Wrapper;
