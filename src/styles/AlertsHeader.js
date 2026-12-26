import styled from "styled-components";
const Wrapper = styled.main`
  width: var(--fixed-width);
  max-width: 90vw;
  .alerts {
    background-color: #bd1c11;
    color: white;
    padding: 0.7rem;
    display: flex;
    align-items: center;
    gap: 0.7rem;
    .alert-numbers {
      position: relative;
    }

    svg {
      color: white;
      font-size: 1.3rem;
    }
    span {
      position: absolute;
      bottom: 0.8rem;
      left: 1.2rem;
      font-size: 0.7rem;
    }
    h4 {
      border-left: 1px solid white;
      padding-left: 1rem;
      
    }
  }
`;
export default Wrapper;
