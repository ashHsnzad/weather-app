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
  }
  h2,
  h3 {
    font-weight: 700;
  }
  .temp {
    display: flex;
    align-items: stretch;
    .degree {
      gap: 2px;
      sup {
        font-weight: 700;
      }
    }
  }

  .real-feel {
    display: flex;
    align-items: stretch;
    small {
      font-size: 10px;
    }
  }

  @media (max-width: 786px) {
    .weather-cart {
      display: none;
    }
    .weather-cart-rectangular {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 0.8rem;
      div {
        display: flex;
        justify-content: center;
        align-items: center;
        img {
          height: 3rem;
        }
      }
    }
    .temp h3 {
      font-weight: 400;
    }
  }
`;

export default Wrapper;
