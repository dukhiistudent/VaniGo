import { SignUp } from "@clerk/nextjs";

const SignUpPage = () => {
  return <SignUp fallbackRedirectUrl="/learn" />;
};

export default SignUpPage;
