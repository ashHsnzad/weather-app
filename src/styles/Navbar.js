import styled from "styled-components";

const WrapperNavbar = styled.nav`
  position: sticky;
  top: 0;
  z-index: 20000;
  margin-bottom: 3rem;
  background-color: black;
  color: var(--white);
  display: flex;
  justify-content: center;
  height: 4rem;
  transition: background-color 0.3s ease;
  &.scrolled {
    background-color: rgba(0, 0, 0, 0.5);
  }
  .nav-center {
    width: var(--view-width);
    max-width: var(--max-width);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .nav-logo {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
  }
  .nav-logo svg {
    fill: #e7ffb3;
    width: 3rem;
    height: 4rem;
  }

  .logo {
    font-size: 1.3rem;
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
  .nav-links {
    display: flex;
    gap: 1rem;
    cursor: pointer;
  }

  .nav-links a:hover {
    color: var(--primary-500);
  }
  .nav-links a.active {
    color: var(--primary-400);
  }

  a {
    color: white;
  }

  /* @media screen and (max-width: 768px) {
    .menu-btn {
      display: block;
    }
    .nav-links {
      display: none;
    }
  } */
`;
export default WrapperNavbar;
