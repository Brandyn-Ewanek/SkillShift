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
      buildCommand: "npx --yes @opennextjs/aws@latest build",
      domain: {
        name: "skillshift.work",
        redirects: ["www.skillshift.work"],
      },
    });
  },
});
