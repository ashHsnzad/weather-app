import styled from "styled-components";

export const WrapperTopNavbar = styled.header`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100vw;
  position: sticky;
  top: 0;
  z-index: 1500;
  .top-navbar {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100vw;
    background-color: black;
    color: white;
    height: 4rem;
    h4 {
      color: white;
    }
  }

  .top-nav-center {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    align-items: center;
    width: var(--view-width);
    max-width: var(--max-width);
    min-width: 0;
  }

  .left-side {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    min-width: 0;
    flex: 1;
    overflow: hidden;
  }

  .logo {
    display: flex;
    justify-content: center;
    align-items: center;
    color: white;
    flex-shrink: 0;
    svg {
      fill: #e7ffb3;
      width: 3rem;
      height: 4rem;
    }
    &:hover {
      color: #e7ffb3;
    }
  }
  .summary {
    margin-left: 10px;
    display: flex;
    align-items: center;
    gap: 10px;
    height: 3rem;
    min-width: 0;
    h4 {
      min-width: 0;
      overflow: hidden;
      flex: 1;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    div {
      display: flex;
      align-items: center;
      flex-shrink: 0;
      img {
        height: 2.2rem;
        margin-left: 2px;
      }
      .degree small {
        font-size: 10px;
      }
    }
  }

  .right-side {
    display: flex;
    align-items: center;
    gap: 2rem;
    flex-grow: 0;
    flex-shrink: 1;
    width: 400px;
    max-width: 55%;
    min-width: 0;
    margin: 0.3rem 0;
  }

  .auto-complete {
    width: 300px;
    position: fixed;
    top: 2.9rem;
  }

  .menu-btn {
    cursor: pointer;
    background-color: transparent;
    border: none;
    outline: none;
    svg {
      color: white;
      font-size: 1.2rem;
    }
  }

  .menu-btn.hide-btn {
    visibility: none;
  }
  @media (max-width: 768px) {
    .form-input {
      padding: 0.6rem 0.75rem;
    }
    .top-navbar {
      height: 3rem;
    }
    .logo {
      h3 {
        display: none;
      }
      svg {
        width: 2rem;
        height: 2rem;
      }
    }
    .right-side {
      gap: 0.5rem;
    }
  }
`;

const WrapperReports = styled.nav`
  .reports {
    width: var(--fixed-width);
    margin: 0 1.9rem;
    display: flex;
    justify-content: start;
    gap: 4rem;
    height: 3rem;
    border-bottom: 1px solid var(--grey-400);
    max-width: 90vw;
    a {
      text-decoration: none;
      color: var(--grey-700);
      display: flex;
      justify-content: center;
      align-items: center;
      &.active {
        color: black;
        border-bottom: 1px solid red;
      }
    }
  }
  h5 {
    text-transform: uppercase;
  }
`;

export default WrapperReports;
