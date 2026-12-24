import { runTestQuery } from "../../helpers.ts";

test("adds a relational root's refs to its implementations", async () => {
  const { data, errors } = await runTestQuery(
    `{
      allRelationalItems(orderBy: ID_ASC) {
        nodes { authorId author { personId } }
      }
      allRelationalTopics {
        nodes { authorId author { personId } }
      }
    }`,
    {
      schema: "polymorphic",
      setupSql: `
        comment on table polymorphic.relational_items is $$
          @interface mode:relational
          @type TOPIC references:relational_topics
          @type POST references:relational_posts
          @type DIVIDER references:relational_dividers
          @type CHECKLIST references:relational_checklists
          @type CHECKLIST_ITEM references:relational_checklist_items
          @ref author to:Person singular via:people
          $$;
      `,
    },
    { path: __filename },
  );
  expect(errors).toBeFalsy();
  for (const { nodes } of [
    data!.allRelationalItems,
    data!.allRelationalTopics,
  ]) {
    expect(nodes).not.toHaveLength(0);
    for (const { authorId, author } of nodes) {
      expect(author).toEqual({ personId: authorId });
    }
  }
}, 60000);
