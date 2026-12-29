import styled from "styled-components";
const Wrapper = styled.article`
  display: flex;
  flex-direction: column;
  max-width: var(--max-width);
  margin: 1rem auto;
  justify-content: center;
  /* min-height: 100vh; */
  .alerts {
    border-radius: var(--borderRadius);
    overflow: hidden;
    width: 100%;
    box-shadow: var(--shadow-1);
  }
  .map-container {
    width: var(--fixed-width);
    max-width: 90vw;
    margin-bottom: 1rem;
    border-radius: var(--borderRadius);
    background-color: var(--white);
  }
  .map {
    cursor: grab;
  }
  .map-title {
    display: flex;
    justify-content: space-between;
    padding: 1rem;
  }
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
