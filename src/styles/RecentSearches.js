import styled from "styled-components";

const Wrapper = styled.section`
  background-color: white;
  box-shadow: var(--shadow-2);
  position: relative;
  left: 0;
  width: 100%;
  border-bottom-left-radius: var(--borderRadius);
  border-bottom-right-radius: var(--borderRadius);
  container-type: inline-size;
  .recent-title {
    padding: 10px;
    h5 {
      color: var(--grey-600);
    }
    border-block: 1px solid var(--grey-100);
  }

  .recent-search {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--grey-100);
    padding: 10px;
    &:hover {
      background-color: var(--grey-100);
    }
  }
  .location {
    h3 {
      font-weight: 600;
      color: black;
      margin-bottom: 5px;
    }
    h5 {
      margin-bottom: 0;
      color: var(--grey-500);
    }
  }
  img {
    width: 3rem;
  }
  h3 {
    font-weight: 600;
    color: var(--grey-800);
  }
  :last-child div {
    border-bottom: none;
    border-bottom-left-radius: var(--borderRadius);
    border-bottom-right-radius: var(--borderRadius);
  }
  small {
    color: var(--grey-500);
  }
  .icon-temp {
    width: 25%;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  @container (max-width: 400px) {
   .icon-temp img {
    display: none;
   }
   .icon-temp {
    justify-content: end;
   }
  }
  @container (max-width: 300px) {
   .icon-temp {
    display: none;
    
   }
  }

`;
export default Wrapper;
