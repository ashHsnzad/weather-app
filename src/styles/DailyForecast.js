import styled from "styled-components";
const Wrapper = styled.article`
  display: flex;
  flex-direction: column;
  width: var(--fixed-width);
  max-width: 90vw;
  margin: 1rem 0;
  gap: 1px;

  .daily-title {
    background-color: var(--white);
    padding: 1rem;
    border-top-right-radius: var(--borderRadius);
    border-top-left-radius: var(--borderRadius);
    h4 {
      text-transform: uppercase;
    }
  }
  .daily-forecast {
    display: flex;
    flex-direction: column;
    gap: 1px;
    border-bottom-right-radius: var(--borderRadius);
    border-bottom-left-radius: var(--borderRadius);
    overflow: hidden;
  }
  .each-day {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    background-color: var(--white);
    width: 100%;
    padding: 0.3rem 1rem;
    box-sizing: border-box;
  }
  .date-overall {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    width: 35%;
    flex-shrink: 0;
    margin-right: 60px;
  }
  .date {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    h4 {
      font-weight: 700;
      text-transform: uppercase;
    }
  }
  .overall {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    img {
      width: 50px;
    }
  }

  .high-low {
    display: flex;
    align-items: baseline;
    gap: 5px;
  }
  .high,
  .low {
    display: flex;
    align-items: center;
  }
  .high {
    h2 {
      font-weight: 700;
    }
  }

  .low {
    .degree {
      small {
        line-height: 0.3;
        font-size: 10px;
      }
      sup {
        line-height: 0.6;
      }
    }
  }
  .day-night-rain {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex: 0 1 50%;
    min-width: 0;
    gap: 10px;
  }
  .day-night {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    min-width: 0;
    flex: 1;
  }
  .day-night div {
    margin: 0;
    display: flex;
    align-items: center;
    min-width: 0;
    h5 {
      flex-shrink: 0;
    }

    span {
      display: block;
      font-size: 1rem;
      overflow: hidden;
      flex: 1;
      min-width: 0;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    img {
      width: 30px;
      flex-shrink: 0;
    }
  }
  .morning span {
    font-weight: 700;
  }
  .precipitation-chance {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 5px;
    flex-shrink: 0;
    span {
      white-space: nowrap;
      width: 2rem;
    }
  }

  @media (max-width: 768px) {
    .date {
      h4 {
        font-size: 0.9rem;
      }
      span {
        font-size: 0.9rem;
      }
    }
    .overall {
      img {
        width: 40px;
      }
    }
  }
`;
export default Wrapper;
