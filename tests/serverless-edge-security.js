const template = `
FunctionUrlConfig:
  # ruleid: robusta-vibe-lambda-url-auth-none
  AuthType: NONE
FunctionUrlConfig:
  # ok: robusta-vibe-lambda-url-auth-none
  AuthType: AWS_IAM
Auth:
  # ruleid: robusta-vibe-lambda-url-auth-none
  AuthorizationType: NONE
`;

// ruleid: robusta-vibe-lambda-url-auth-none
fn.addFunctionUrl({ authType: lambda.FunctionUrlAuthType.NONE });
// ok: robusta-vibe-lambda-url-auth-none
fn.addFunctionUrl({ authType: lambda.FunctionUrlAuthType.AWS_IAM });
