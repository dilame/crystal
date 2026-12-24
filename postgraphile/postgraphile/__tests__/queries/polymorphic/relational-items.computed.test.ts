import { runTestQuery } from "../../helpers.ts";

test("supports a relational root's computed columns on the interface and its implementations", async () => {
  const { data, errors } = await runTestQuery(
    `{
      allRelationalItems(first: 4, orderBy: ID_ASC) {
        nodes { title label }
      }
      allRelationalTopics(first: 1) {
        nodes { title label }
      }
    }`,
    {
      schema: "polymorphic",
      setupSql: `
        create function polymorphic.relational_items_label(i polymorphic.relational_items) returns text as $$
          select i.type || ' ' || i.id;
        $$ language sql stable;
        -- These implementations have their own label/title, which take precedence
        create function polymorphic.relational_posts_label(p polymorphic.relational_posts) returns text as $$
          select 'Custom ' || p.post_item_id;
        $$ language sql stable;
        create function polymorphic.relational_items_title(i polymorphic.relational_items) returns text as $$
          select 'Untitled';
        $$ language sql stable;
      `,
    },
    { path: __filename },
  );
  expect(errors).toBeFalsy();
  const topic = { title: "PostGraphile version 5", label: "TOPIC 1" };
  expect(data!.allRelationalItems.nodes).toEqual([
    topic,
    { title: "Temporary test topic", label: "TOPIC 2" },
    { title: "Headline features", label: "DIVIDER 3" },
    { title: "Better planning", label: "Custom 4" },
  ]);
  expect(data!.allRelationalTopics.nodes).toEqual([topic]);
}, 60000);
