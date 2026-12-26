import styled from "styled-components";
const Wrapper = styled.article`
  display: flex;
  flex-direction: column;
  max-width: var(--max-width);
  margin: 1rem auto 0;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  .alerts {
    border-radius: var(--borderRadius);
    overflow: hidden;
    width: 100%;
    box-shadow: var(--shadow-1);
  }
  .map-container {
    width: var(--fixed-width);
    max-width: 90vw;
    margin: 1rem 0;
    border-radius: var(--borderRadius);
    background-color: var(--white);
  }
  .map-title {
    display: flex;
    justify-content: space-between;
    padding: 1rem;
    a {
      &:hover {
        color: var(--primary-500);
      }
    }
  }
  .map-container .leaflet-container {
    cursor: pointer;
  }

  .leaflet-dragging & .map-container .leaflet-container,
  .leaflet-dragging & .map-container .leaflet-container .leaflet-interactive,
  .map-container .leaflet-container.leaflet-dragging {
    cursor: grabbing;
  }
`;

export default Wrapper;
