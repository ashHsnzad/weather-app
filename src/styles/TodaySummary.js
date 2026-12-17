import styled from "styled-components";
const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  width: var(--fixed-width);
  max-width: 90vw;
  margin: 1rem 0;
  gap: 1px;
  img {
    height: 30px;
  }

  .today-title {
    display: flex;
    justify-content: space-between;
    background-color: var(--white);
    padding: 1rem;
    border-top-right-radius: var(--borderRadius);
    border-top-left-radius: var(--borderRadius);
  }

  .date {
    font-weight: 500;
    text-transform: uppercase;
  }
  .today-high-low {
    background-color: var(--white);
    padding: 1rem;
    border-bottom-right-radius: var(--borderRadius);
    border-bottom-left-radius: var(--borderRadius);
    display: flex;
    flex-direction: column;
  }
  .today,
  .tonight {
    margin: 0;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    h3:first-of-type {
      font-weight: 700;
      margin-right: 0.3rem;
    }
    img {
      width: 3rem;
      height: 3rem;
    }
  }
  .temp {
    margin-left: 1rem;
    font-weight: 700;
  }
  .degree {
    sup {
      font-weight: 700;
      line-height: 0.4rem;
    }
    small {
      line-height: 0.2rem;
      font-size: 12px;
    }
  }
`;

export default Wrapper;
