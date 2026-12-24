import { runTestQuery } from "../../helpers.ts";

test("resolves a ref that reaches a union through a single path", async () => {
  const { data, errors } = await runTestQuery(
    `{
      allLogEntries(orderBy: ID_ASC) {
        nodes {
          personId
          author { __typename ... on Person { personId } }
        }
      }
    }`,
    {
      schema: "polymorphic",
      setupSql: `
        comment on table polymorphic.log_entries is $$
          @ref author to:PersonOrOrganization singular via:people
          $$;
      `,
    },
    { path: __filename },
  );
  expect(errors).toBeFalsy();
  const entries = data!.allLogEntries.nodes;
  expect(entries).not.toHaveLength(0);
  for (const { personId, author } of entries) {
    expect(author).toEqual(
      personId === null ? null : { __typename: "Person", personId },
    );
  }
}, 60000);
