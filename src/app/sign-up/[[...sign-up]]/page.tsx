import { SignUp } from "@clerk/nextjs";

function SignInPage() {
  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <SignUp
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "shadow-lg",
          },
        }}
      />
    </div>
  );
}

export default SignInPage;
