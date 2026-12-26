import styled from "styled-components";
const Wrapper = styled.main`
  width: var(--fixed-width);
  max-width: 90vw;
  margin-top: 1rem;
  gap: 2rem;
  .further-ahead {
    display: flex;
    flex-direction: column;
    justify-content: left;
    align-items: start;
    gap: 5px;
    h4 {
      text-transform: uppercase;
    }
    .title {
      border-bottom: 1px solid var(--grey-400);
      width: 100%;
      display: flex;
      padding-bottom: 5px;
      h4 {
        font-weight: 300;
      }
    }
    a {
      display: flex;
      justify-content: space-between;
      width: 100%;
      border-bottom: 1px solid var(--grey-400);
      padding-bottom: 5px;
    }
    a:last-child {
      border-bottom: none;
      padding: 0;
    }
  }
`;
export default Wrapper;
