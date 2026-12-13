/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "skill-shift",
      removal: input?.stage === "production" ? "retain" : "remove",
      home: "aws",
    };
  },
  async run() {
    const leadsTable = new sst.aws.Dynamo("LeadsTable", {
      fields: {
        email: "string",
        source: "string",
      },
      primaryIndex: { hashKey: "email", rangeKey: "source" },
    });

    const email = new sst.aws.Email("SkillShiftEmail", {
      sender: "skillshift.work",
      dmarc: "v=DMARC1; p=quarantine; adkim=s; aspf=s;",
    });

    new sst.aws.Nextjs("SkillShiftWeb", {
      buildCommand: "npx --yes @opennextjs/aws@latest build",
      link: [leadsTable, email],
      permissions: [
        {
          actions: ["bedrock:InvokeModel"],
          resources: [
            "arn:aws:bedrock:*::foundation-model/*",
            "arn:aws:bedrock:*:*:inference-profile/*",
          ],
        },
      ],
      domain: {
        name: "skillshift.work",
        redirects: ["www.skillshift.work"],
      },
    });
  },
});
