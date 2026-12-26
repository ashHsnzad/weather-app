import styled from "styled-components";
const Wrapper = styled.section`
  background-color: rgba(64, 71, 92, 0.32);

  a {
    color: white;
  }
  border-radius: 6px;
  .weather-cart-rectangular {
    display: none;
  }
  .weather-cart {
    padding-block: 1rem;
    padding-left: 0.8rem;
    div {
      display: flex;
      align-items: center;
      height: auto;
    }
    h3 {
      font-weight: 700;
      margin-bottom: 5px;
    }
  }

  small {
    color: white;
  }
  p {
    font-weight: 300;
  }

  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    .weather-cart {
      display: none;
    }
    .weather-cart-rectangular {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 0.8rem;
    }
    .icon-temp {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 25%;
      img {
        height: 3rem;
      }
    }
  }
`;

export default Wrapper;
