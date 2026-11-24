# Ticket Board

## Storybook

- Storybook runs at http://localhost:6006 (`npm run storybook`). The Storybook MCP server
  (`/mcp`) only works while it's running.
- Before writing or changing UI, use the Storybook MCP tools to look up existing components
  and their props. Reuse components from `src/components/` before creating new ones.
- Every component needs a `*.stories.tsx` file next to it covering its main states.
- Data-loading components get API responses mocked with MSW (see `.storybook/msw-handlers.ts`),
  never the real API.
- After changing a component, run `npx vitest --project=storybook --run` and fix failures,
  including a11y violations.
