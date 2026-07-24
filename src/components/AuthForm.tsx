"use client"

import { useRouter } from "next/navigation"
import { toast } from "sonner";
import { CardContent, CardFooter } from "./ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { startTransition, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";

type Props = {
  type: "login" | "signUp"
}

function AuthForm({ type }: Props) {
  const isLoginForm = type == 'login';
  const router = useRouter();

  const [isPending, startTransition] = useTransition()

  const handleSubmit = (formData: FormData) => {
    console.log("Form submitted")
  };

  return (
    <form action={handleSubmit}>
      <CardContent className="grid w-full items-center gap-4">
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="emial">Email</Label>
          <Input id="email" name="email" placeholder="Enter your Email" type="email" required disabled={isPending} />
        </div>

        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" placeholder="Enter your Password" type="password" required disabled={isPending} />
        </div>
      </CardContent>
      <CardFooter className="mt-4 flex flex-col gap-6">
        <Button className="w-full">
          {isPending ? <Loader2 className="animate-spin" /> : isLoginForm ? "Login" : "Sign Up"}
        </Button>

        <p className="text-xs">
          {isLoginForm ? "Don't have an account yet ? " : "Already have an account."}{" "}
          <Link href={isLoginForm ? "/sign-up": "/login"} className={`text-blue-500 underline ${isPending ? "pointer-events-none opacity-50" : ""} `}>
          {isLoginForm ? "Sign Up" : "Login"} 
          </Link>
        </p>
      </CardFooter>
    </form>
  )
}

export default AuthForm