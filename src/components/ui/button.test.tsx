import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Button, buttonVariants } from "./button"

describe("Button component", () => {
  it("renders with default variant and size", () => {
    render(<Button>Click me</Button>)
    const button = screen.getByRole("button", { name: "Click me" })
    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute("data-slot", "button")
  })

  it("renders children correctly", () => {
    render(<Button>Submit</Button>)
    expect(screen.getByText("Submit")).toBeInTheDocument()
  })

  it("applies custom className", () => {
    render(<Button className="custom-class">Test</Button>)
    const button = screen.getByRole("button")
    expect(button.className).toContain("custom-class")
  })

  it("renders as disabled when disabled prop is passed", () => {
    render(<Button disabled>Disabled</Button>)
    const button = screen.getByRole("button")
    expect(button).toBeDisabled()
  })

  it("passes additional props to underlying element", () => {
    render(<Button aria-label="close button">X</Button>)
    expect(screen.getByRole("button", { name: "close button" })).toBeInTheDocument()
  })
})

describe("buttonVariants", () => {
  it("generates default variant classes", () => {
    const classes = buttonVariants()
    expect(classes).toContain("bg-primary")
    expect(classes).toContain("text-primary-foreground")
  })

  it("generates outline variant classes", () => {
    const classes = buttonVariants({ variant: "outline" })
    expect(classes).toContain("border-border")
    expect(classes).toContain("bg-background")
  })

  it("generates secondary variant classes", () => {
    const classes = buttonVariants({ variant: "secondary" })
    expect(classes).toContain("bg-secondary")
    expect(classes).toContain("text-secondary-foreground")
  })

  it("generates ghost variant classes", () => {
    const classes = buttonVariants({ variant: "ghost" })
    expect(classes).not.toContain("bg-primary")
    expect(classes).toContain("hover:bg-muted")
  })

  it("generates destructive variant classes", () => {
    const classes = buttonVariants({ variant: "destructive" })
    expect(classes).toContain("text-destructive")
  })

  it("generates link variant classes", () => {
    const classes = buttonVariants({ variant: "link" })
    expect(classes).toContain("text-primary")
    expect(classes).toContain("underline-offset-4")
  })

  it("generates xs size classes", () => {
    const classes = buttonVariants({ size: "xs" })
    expect(classes).toContain("h-6")
  })

  it("generates sm size classes", () => {
    const classes = buttonVariants({ size: "sm" })
    expect(classes).toContain("h-7")
  })

  it("generates default size classes", () => {
    const classes = buttonVariants({ size: "default" })
    expect(classes).toContain("h-8")
  })

  it("generates lg size classes", () => {
    const classes = buttonVariants({ size: "lg" })
    expect(classes).toContain("h-9")
  })

  it("generates icon size classes", () => {
    const classes = buttonVariants({ size: "icon" })
    expect(classes).toContain("size-8")
  })

  it("generates icon-xs size classes", () => {
    const classes = buttonVariants({ size: "icon-xs" })
    expect(classes).toContain("size-6")
  })

  it("generates icon-sm size classes", () => {
    const classes = buttonVariants({ size: "icon-sm" })
    expect(classes).toContain("size-7")
  })

  it("generates icon-lg size classes", () => {
    const classes = buttonVariants({ size: "icon-lg" })
    expect(classes).toContain("size-9")
  })

  it("combines variant and size", () => {
    const classes = buttonVariants({ variant: "outline", size: "lg" })
    expect(classes).toContain("border-border")
    expect(classes).toContain("h-9")
  })

  it("includes base classes in all variants", () => {
    const classes = buttonVariants({ variant: "default", size: "default" })
    expect(classes).toContain("inline-flex")
    expect(classes).toContain("items-center")
    expect(classes).toContain("justify-center")
    expect(classes).toContain("rounded-lg")
    expect(classes).toContain("font-medium")
  })
})
