import styled from "styled-components";
const Wrapper = styled.section`
  width: 100%;
  height: 355px;
  max-width: 90vw;
  .leaflet-container {
    border-bottom-left-radius: var(--borderRadius);
    border-bottom-right-radius: var(--borderRadius);
    box-shadow: var(--shadow-2);
  }
`;
export default Wrapper;
