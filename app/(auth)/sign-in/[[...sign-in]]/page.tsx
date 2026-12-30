import { SignIn } from "@clerk/nextjs";

const SignInPage = () => {
  return <SignIn fallbackRedirectUrl="/learn" />;
};

export default SignInPage;
