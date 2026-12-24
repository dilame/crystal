import { runTestQuery } from "../../helpers.ts";

test("supports condition and orderBy on an interface's connection field", async () => {
  const { data, errors } = await runTestQuery(
    `{
      allApplications(only: [AwsApplication], condition: { id: 1 }) {
        nodes {
          vulnerabilities(condition: { cvssScore: 7.2 }, orderBy: [NAME_DESC]) {
            nodes { name }
          }
        }
      }
    }`,
    { schema: "polymorphic" },
    { path: __filename },
  );
  expect(errors).toBeFalsy();
  expect(data!.allApplications.nodes[0].vulnerabilities.nodes).toEqual([
    { name: "Timing attack" },
    { name: "Malware" },
    { name: "License" },
    { name: "Information disclosure" },
  ]);
}, 60000);
