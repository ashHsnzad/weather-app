import styled from "styled-components";
const Wrapper = styled.main`
  height: 100vh;
  background-color: white;
  .content {
    margin: 1.2rem auto;
    display: flex;
    flex-direction: column;
    padding-inline: 1.2rem;
  }
  .result-length {
    padding-bottom: 1.2rem;
    border-bottom: 1px solid var(--grey-300);
  }
  .loader {
    margin-top: 5rem;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .each-location {
    padding-block: 1rem;
    border-bottom: 1px solid var(--grey-300);
    h4 {
      font-weight: 700;
      margin-bottom: 8px;
    }
    h5 {
      color: var(--grey-500);
    }
  }
  .error {
    display: flex;
    flex-direction: column;
    justify-content: left;
    align-items: center;
    margin-top: 2rem;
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
