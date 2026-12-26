import styled from "styled-components";
const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: left;
  width: 600px;
  max-width: 90vw;
  margin: 3rem auto 4rem;
  gap: 1rem;
  position: relative;
  h4,
  h5 {
    text-transform: uppercase;
  }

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
  .recent-locations {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    justify-content: left;
    align-items: space-between;
    margin-top: 1rem;
  }
  .carts-container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 1rem;
  }

  .opaque {
    opacity: 50%;
  }

  .map-container {
    margin-top: 1rem;
    background-color: white;
    overflow: hidden;
    border-radius: var(--borderRadius);
    box-shadow: var(--shadow-2);
  }
  .map-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 1rem 1rem;
    a {
      &:hover {
        color: var(--primary-500);
      }
    }
  }
  .see-more {
    display: flex;
    gap: 0.3rem;
    justify-content: space-between;
    align-items: center;
    h5 {
      text-transform: capitalize;
    }
  }
  .map-link .leaflet-container {
    cursor: pointer;
  }

  .leaflet-dragging & .map-link .leaflet-container,
  .leaflet-dragging & .map-link .leaflet-container .leaflet-interactive,
  .map-link .leaflet-container.leaflet-dragging {
    cursor: grabbing;
  }

  @media (max-width: 768px) {
    .carts-container {
      display: grid;
      grid-template-columns: 1fr;
      /* flex-direction: column; */
      gap: 1rem;
    }
  }
`;
export default Wrapper;
