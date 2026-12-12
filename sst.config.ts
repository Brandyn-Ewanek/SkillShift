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
    new sst.aws.Nextjs("SkillShiftWeb", {
      buildCommand: "npx --yes @opennextjs/aws@3.9.14 build --dangerously-use-unsupported-next-version",
      domain: {
        name: "skillshift.work",
        redirects: ["www.skillshift.work"],
      },
    });
  },
});
