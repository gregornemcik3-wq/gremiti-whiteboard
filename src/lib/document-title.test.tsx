import { cleanup, render } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { documentTitle, useDocumentTitle } from "./document-title"

afterEach(cleanup)

test("bare product name when there is no page context", () => {
  expect(documentTitle()).toBe("GREMITI Whiteboard")
  expect(documentTitle(undefined)).toBe("GREMITI Whiteboard")
  expect(documentTitle("")).toBe("GREMITI Whiteboard")
})

test("page context first, product last", () => {
  expect(documentTitle("Roadmap sketch")).toBe("Roadmap sketch — GREMITI Whiteboard")
})

test("chrome pages join with a middle dot, content with an em dash", () => {
  expect(documentTitle("All drawings", { chrome: true })).toBe(
    "All drawings · GREMITI Whiteboard",
  )
  expect(documentTitle("", { chrome: true })).toBe("GREMITI Whiteboard")
})

function TitledPage({
  context,
  chrome,
}: {
  context?: string
  chrome?: boolean
}) {
  useDocumentTitle(context, { chrome })
  return null
}

test("hook supports the chrome separator", () => {
  render(<TitledPage context="All drawings" chrome />)
  expect(document.title).toBe("All drawings · GREMITI Whiteboard")
})

test("hook sets the tab title from the page context", () => {
  render(<TitledPage context="Roadmap sketch" />)
  expect(document.title).toBe("Roadmap sketch — GREMITI Whiteboard")
})

test("hook tracks renames", () => {
  const { rerender } = render(<TitledPage context="Untitled Drawing" />)
  rerender(<TitledPage context="Q3 plan" />)
  expect(document.title).toBe("Q3 plan — GREMITI Whiteboard")
})

test("hook falls back to the bare product name without context", () => {
  render(<TitledPage />)
  expect(document.title).toBe("GREMITI Whiteboard")
})

test("hook restores the bare product name on unmount", () => {
  const { unmount } = render(<TitledPage context="Roadmap sketch" />)
  unmount()
  expect(document.title).toBe("GREMITI Whiteboard")
})
