import { GemeenteNijmegenCdkApp } from '@gemeentenijmegen/projen-project-type';

const project = new GemeenteNijmegenCdkApp({
  name: 'geo-storage',
  cdkVersion: '2.1.0',
  defaultReleaseBranch: 'main',
  projenrcTs: true,
  deps: [
    '@gemeentenijmegen/projen-project-type',
    '@gemeentenijmegen/cross-region-parameters',
    '@gemeentenijmegen/dnssec-record',
    '@aws-sdk/client-kms',
    '@aws-sdk/client-s3',
  ],
});

// Het project type zet cfn-lint met W3005 en W2001 genegeerd (workflow gebruikt de task cfn-lint).
// W3045 voegen we hier toe: zie CloudFront logs bucket.
const cfnLintCommand = 'cfn-lint cdk.out/**/*.template.json -i W3005 W2001 W3045';
project.tasks.tryFind('cfn-lint')?.reset(cfnLintCommand);
project.tasks.tryFind('lint')?.reset(cfnLintCommand);

project.synth();