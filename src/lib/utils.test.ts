import { describe, it, expect } from "vitest"
import { cn } from "./utils"

describe("cn utility", () => {
  it("returns empty string for no arguments", () => {
    expect(cn()).toBe("")
  })

  it("merges single class string", () => {
    expect(cn("text-red-500")).toBe("text-red-500")
  })

  it("merges multiple class strings", () => {
    expect(cn("text-red-500", "bg-blue-500")).toBe("text-red-500 bg-blue-500")
  })

  it("handles conditional classes", () => {
    expect(cn("base-class", false && "hidden", "visible")).toBe(
      "base-class visible"
    )
  })

  it("resolves Tailwind conflicts (last wins)", () => {
    expect(cn("px-4", "px-2")).toBe("px-2")
  })

  it("resolves multiple Tailwind conflicts", () => {
    expect(cn("text-red-500", "text-blue-500")).toBe("text-blue-500")
  })

  it("handles undefined and null inputs", () => {
    expect(cn("base", undefined, null, "extra")).toBe("base extra")
  })

  it("handles array inputs via clsx", () => {
    expect(cn(["text-sm", "font-bold"])).toBe("text-sm font-bold")
  })

  it("handles object inputs via clsx", () => {
    expect(cn({ "text-red-500": true, "bg-blue-500": false })).toBe(
      "text-red-500"
    )
  })

  it("merges complex mix of inputs", () => {
    const result = cn(
      "inline-flex items-center",
      "rounded-lg border",
      undefined,
      { "bg-primary": true, "bg-secondary": false }
    )
    expect(result).toBe("inline-flex items-center rounded-lg border bg-primary")
  })

  it("handles empty strings", () => {
    expect(cn("", "text-sm", "")).toBe("text-sm")
  })

  it("deduplicates identical classes", () => {
    expect(cn("flex flex", "flex")).toBe("flex")
  })
})
