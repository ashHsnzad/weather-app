import styled from "styled-components";
const Wrapper = styled.main`
  margin-bottom: 4rem;
  .loader {
    margin-top: 5rem;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .error {
    display: flex;
    flex-direction: column;
    justify-content: left;
    align-items: center;
    h2,
    h3 {
      font-weight: 700;
    }
    h3 {
      background-color: white;
      color: red;
      border-radius: var(--borderRadius);
      margin-top: 1rem;
      padding: 10px;
      box-shadow: var(--shadow-2);
    }
    img {
      max-width: 450px;
      margin-top: 2rem;
    }
  }
`;
export default Wrapper;
