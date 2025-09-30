import React from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
    return (
        <header className="bg-gradient-primary py-3 shadow-sm">
            <div className="container d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-3">
                      <span className="fs-2 fw-bold text-dark" style={{letterSpacing: '1px', fontFamily: 'Montserrat, sans-serif'}}>Taskify Pro</span>
                </div>
                                <nav>
                                    <ul className="nav nav-pills gap-2">
                                        <li className="nav-item">
                                            <NavLink
                                                to="/"
                                                end
                                                className={({ isActive }) =>
                                                    `nav-link px-4${isActive ? ' active bg-warning text-dark' : ''}`
                                                }
                                            >
                                                Home
                                            </NavLink>
                                        </li>
                                        <li className="nav-item">
                                            <NavLink
                                                to="/about"
                                                className={({ isActive }) =>
                                                    `nav-link px-4${isActive ? ' active bg-warning text-dark' : ''}`
                                                }
                                            >
                                                About us
                                            </NavLink>
                                        </li>
                                        <li className="nav-item">
                                            <NavLink
                                                to="/contact"
                                                className={({ isActive }) =>
                                                    `nav-link px-4${isActive ? ' active bg-warning text-dark' : ''}`
                                                }
                                            >
                                                Contact us
                                            </NavLink>
                                        </li>
                                    </ul>
                                </nav>
                <form className="d-flex" style={{maxWidth: '220px'}}>
                    <input type="search" className="form-control rounded-start-pill" placeholder="Search..." aria-label="Search" />
                    <button className="btn btn-warning rounded-end-pill ms-1" type="submit">Go</button>
                </form>
            </div>
        </header>
    );
};

export default Header;