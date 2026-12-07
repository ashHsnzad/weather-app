import styled from "styled-components";
const Wrapper = styled.aside`
  &.sidebar {
    position: fixed;
    top: 0;
    right: 0;
    width: 20vw;
    height: 100%;
    opacity: 0;
    visibility: hidden;
    margin-left: 1rem;
  }
  &.show-sidebar {
    opacity: 1;
    visibility: visible;
    background-color: var(--white);
    z-index: 100000000;
  }

  .sidebar-container {
    position: relative;
    display: flex;
    flex-direction: column;
  }

  .sidebar-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-direction: row;
    position: relative;
    border-bottom: 1px solid var(--grey-200);
    padding: 1rem 1.5rem;
  }
  .nav-logo {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
  }
  .logo-img {
    height: 1rem;
  }
  .logo {
    font-size: 1.3rem;
  }
  .aside-close-btn {
    border: none;
    cursor: pointer;
    background: transparent;
    font-size: 1.2rem;
    position: absolute;
    right: 1.5rem;
    display: flex;
    align-items: end;
  }

  .settings {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    justify-content: flex-start;
    padding: 1rem 1.5rem;
    border-bottom: 1px solid var(--grey-200);
    h3 {
      display: inline-block;
    }
  }
  .settings-title {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    svg {
      display: inline;
      height: 1.2rem;
      width: 1.2rem;
    }
  }
  .units {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-left: 1rem;
    h4 {
      margin-bottom: 0.2rem;
    }
    select {
      cursor: pointer;
    }
  }
  .current-location {
    padding: 1rem 1.5rem;
    border-bottom: 1px solid var(--grey-200);
    h5 {
      text-transform: uppercase;
    }
  }
  .sidebar-links {
    padding: 1rem 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1.6rem;
    margin-block: 0.5rem;
    a {
      color: var(--black);
      text-transform: capitalize;
      &:hover {
        color: var(--primary-400);
      }
      .active {
        color: var(--primary-300);
      }
    }
  }
  @media (max-width: 1024px) {
    &.show-sidebar {
      width: 40vw;
    }
  }

  @media (max-width: 768px) {
    &.show-sidebar {
      width: 100vw;
    }
  }

  /* @media (min-width: 768px) {
    &.show-sidebar {
      display: none;
    }
  } */
`;

export default Wrapper;
