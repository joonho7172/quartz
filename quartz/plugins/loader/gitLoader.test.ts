import assert from "node:assert/strict"
import { test } from "node:test"
import { formatPluginTypeExports } from "./gitLoader"

test("namespaces duplicate plugin type exports", () => {
  assert.deepEqual(
    formatPluginTypeExports([
      {
        pluginKey: "quartz-community__explorer",
        module: "@quartz-community/explorer",
        types: ["ExplorerOptions", "SortDirection"],
      },
      {
        pluginKey: "quartz-community__bases-page",
        module: "@quartz-community/bases-page",
        types: ["BasesPageOptions", "SortDirection"],
      },
    ]),
    [
      'export type { ExplorerOptions, SortDirection as QuartzCommunityExplorerSortDirection } from "@quartz-community/explorer"',
      'export type { BasesPageOptions, SortDirection as QuartzCommunityBasesPageSortDirection } from "@quartz-community/bases-page"',
    ],
  )
})
