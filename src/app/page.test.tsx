import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import Home from "./page"

describe("Home page", () => {
  it("renders the main element", () => {
    render(<Home />)
    const main = screen.getByRole("main")
    expect(main).toBeInTheDocument()
  })

  it("displays the clone-website instruction text", () => {
    render(<Home />)
    expect(
      screen.getByText(/Clone target not yet built/i)
    ).toBeInTheDocument()
  })

  it("displays the /clone-website command in a code element", () => {
    render(<Home />)
    const code = screen.getByText("/clone-website")
    expect(code).toBeInTheDocument()
    expect(code.tagName.toLowerCase()).toBe("code")
  })

  it("has centered layout styling", () => {
    render(<Home />)
    const main = screen.getByRole("main")
    expect(main.className).toContain("flex")
    expect(main.className).toContain("min-h-screen")
    expect(main.className).toContain("items-center")
    expect(main.className).toContain("justify-center")
  })
})
