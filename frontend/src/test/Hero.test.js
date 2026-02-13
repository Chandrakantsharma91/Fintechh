
import React from 'react'
import { render, screen } from "@testing-library/react";
import '@testing-library/jest-dom';
import Hero from '../landing_pages/home/Hero';

describe("Hero Component", () => {
  test("renders hero image", () => {
    render(<Hero />);

    const heroImage = screen.getByAltText(/hero image/i);

    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute("src", "media/images/homeHero.png");
  });
});

