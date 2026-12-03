import styled from "styled-components";
const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: left;
  width: 600px;
  max-width: 90vw;
  margin: 3rem auto;
  gap: 1rem;
  position: relative;
  h4,
  h5 {
    text-transform: uppercase;
  }

  .carts-container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 1rem;
  }
  .recent-locations {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    justify-content: left;
    align-items: space-between;
    margin-top: 1rem;
  }
  .opaque {
    opacity: 50%;
  }

  .map-container {
    margin-top: 1rem;
    background-color: white;
    overflow: hidden;
    border-radius: var(--borderRadius);
  }
  .map-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 1rem 2rem;
    a {
      &:hover {
        color: var(--primary-500);
      }
    }
  }
`;
export default Wrapper;
