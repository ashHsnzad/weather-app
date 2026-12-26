import styled from "styled-components";
const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  width: var(--fixed-width);
  max-width: 90vw;
  margin-bottom: 1rem;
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
    box-shadow: var(--shadow-1);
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
`;

export default Wrapper;
