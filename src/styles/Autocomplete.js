import styled from "styled-components";
const Wrapper = styled.section`
  border-bottom-left-radius: var(--borderRadius);
  border-bottom-right-radius: var(--borderRadius);
  background-color: white;
  box-shadow: var(--shadow-2);
  position: relative;
  left: 0;
  width: 100%;

  .place-info {
    border-bottom: 1px solid var(--grey-100);
    padding: 10px;
    &:hover {
      background-color: var(--grey-100);
    }
    h3 {
      margin-bottom: 8px;
      font-weight: 600;
      color: black;
    }
    h5 {
      color: var(--grey-600);
      text-transform: capitalize;
    }
  }
  :last-child div {
    border-bottom: none;
    border-bottom-left-radius: var(--borderRadius);
    border-bottom-right-radius: var(--borderRadius);
  }
`;

export default Wrapper;
