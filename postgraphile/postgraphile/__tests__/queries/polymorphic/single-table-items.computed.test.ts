import { runTestQuery } from "../../helpers.ts";

test("supports computed columns on a single table interface", async () => {
  const { data, errors } = await runTestQuery(
    `{
      allSingleTableItems(first: 2) {
        nodes {
          meaningOfLife
          topics(first: 1) { nodes { id title } }
        }
      }
    }`,
    { schema: "polymorphic" },
    { path: __filename },
  );
  expect(errors).toBeFalsy();
  const item = {
    meaningOfLife: 42,
    topics: { nodes: [{ id: 1, title: "PostGraphile version 5" }] },
  };
  expect(data!.allSingleTableItems.nodes).toEqual([item, item]);
}, 60000);
