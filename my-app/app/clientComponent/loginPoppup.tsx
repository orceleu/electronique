"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  User,
} from "firebase/auth";
import logo from "@/public/logo/circuit_skills_logo.jpg";

import {
  Book,
  CalculatorIcon,
  CircuitBoardIcon,
  Eye,
  EyeOff,
  Gift,
  LoaderIcon,
  MessageCircleCodeIcon,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { auth } from "../auth/firebase/config";
import {
  instagramPageLink,
  priceIdInitial,
  welcomeEmail,
} from "../constKey/constKey";
import { sendEmail } from "../auth/function/sendEmail";
import axios from "axios";
import { useToast } from "@/components/hooks/use-toast";
import { usePathname, useRouter } from "next/navigation";
import { RiRobot2Line, RiVisaFill } from "react-icons/ri";
import { MdUpdate } from "react-icons/md";
import Image from "next/image";
import mastercard from "@/public/logo/mastercard.png";
import securePayment from "@/public/logo/securepayment.png";
import { FcGoogle } from "react-icons/fc";
import { FaStripe, FaGoogle } from "react-icons/fa6";
import { IoSchool } from "react-icons/io5";
import { IoMdVideocam } from "react-icons/io";

interface params {
  btn_text: string;
  isSeo: boolean;
  variante: boolean;
  link: boolean;
  text_color: string;
  bg_color: string;
  hover_color: string;
}

export default function LoginPoppup({
  btn_text,
  isSeo,
  variante,
  text_color,
  bg_color,
  hover_color,
  link,
}: params) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(true);
  const [showConfirmPassword, setShowConfirmPassword] = useState(true);

  // États pour afficher/masquer les formulaires email/password à la demande
  const [showEmailLogin, setShowEmailLogin] = useState(false);
  const [showEmailRegister, setShowEmailRegister] = useState(false);

  const { toast } = useToast();
  const pathname = usePathname();
  const navigate = useRouter();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      console.log(` urerr: ${currentUser}`);
      if (currentUser != null) {
        router.replace("/calculators");
        console.log(currentUser?.email);
      }
    });
    return () => unsubscribe();
  }, [router, pathname]);

  async function selectPlan(
    price_id: string,
    stripeCustomerEmail: string | null,
    userId: string | null,
    credit: number,
    isUpdate: boolean,
  ) {
    console.log(price_id);

    await axios
      .post("/api/checkout", {
        price_Id: price_id,
        user_Id: userId,
        customer_Email: stripeCustomerEmail,
        credits: credit,
        isUpdate: isUpdate,
      })
      .then((res) => {
        console.log(res.data);
        router.push(`${res.data.session}`);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  // Connexion / Inscription avec Google avec vérification de première connexion
  const handleGoogleAuth = async () => {
    setIsLoginLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const resUser = result.user;

      // Vérifie si c'est une première connexion (nouvel utilisateur)
      // Note: _tokenResponse.isNewUser est disponible sur les credentials Google Firebase
      const additionalInfo = result as any;
      const isNewUser = additionalInfo?._tokenResponse?.isNewUser;

      if (resUser) {
        if (isNewUser) {
          sendEmail(resUser.email || "", welcomeEmail);
          if (priceIdInitial) {
            selectPlan(priceIdInitial, resUser.email, resUser.uid, 2000, false);
            return;
          }
        }
        router.replace("/calculators");
      }
    } catch (error) {
      console.error(error);
      setIsLoginLoading(false);
      toast({
        variant: "destructive",
        title: `${error}`,
      });
    }
  };

  const handleSignUp = async (e: any) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast({
        variant: "destructive",
        title: "Passwords do not match.",
      });
      return;
    }

    console.log({ email, password });

    setIsLoginLoading(true);
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      console.log({ res });
      if (res) {
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        sendEmail(email, welcomeEmail);

        if (priceIdInitial) {
          selectPlan(priceIdInitial, res.user.email, res.user.uid, 2000, false);
        } else {
          console.log("undefined");
        }

        router.replace("/calculators");
      } else {
        console.log("createUserWithEmailAndPassword error");
      }
    } catch (error) {
      console.log("your password length must be up 6 ");
      console.error(error);
      setIsLoginLoading(false);
      toast({
        variant: "destructive",
        title: `${error}`,
      });
    }
  };

  const HandleSubmit = async (e: any) => {
    e.preventDefault();
    setIsLoginLoading(true);
    try {
      const userCresidential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      console.log(userCresidential.user);

      router.replace("/calculators");
    } catch (error) {
      console.log(error);
      setIsLoginLoading(false);
      toast({
        variant: "destructive",
        title: `${error}`,
      });
    }
  };

  return (
    <div>
      {" "}
      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant={variante ? "default" : "outline"}
            size="sm"
            className={`${text_color} ${bg_color} ${hover_color} font-bold w-full`}
          >
            {btn_text}{" "}
            {isSeo && (
              <span data-nosnippet>
                ({process.env.NEXT_PUBLIC_BUTTON_BUY_PRICE}$)
              </span>
            )}
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>
            {" "}
            <Image
              src={logo}
              alt="Circuitskills logo "
              title="circuitskills logo"
              className="size-[30px] md:size-[40px] mx-auto rounded-full"
              priority
            />{" "}
          </DialogTitle>
          <div>
            <div className="w-full bg-white ">
              <Tabs defaultValue="createAccount" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Login</TabsTrigger>
                  <TabsTrigger value="createAccount">Register</TabsTrigger>
                </TabsList>

                {/* --- LOGIN TAB --- */}
                <TabsContent value="login">
                  <h2 className="text-2xl font-bold text-center text-gray-700 mb-4">
                    Welcome back!
                  </h2>

                  {/* Google Login Option */}
                  <div className="p-1 mb-2">
                    <Button
                      type="button"
                      onClick={handleGoogleAuth}
                      variant="outline"
                      className="w-full flex items-center justify-center gap-2 border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-2"
                    >
                      <FcGoogle className="text-red-500" />
                      Sign in with Google
                    </Button>
                  </div>

                  <div className="flex items-center my-4">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="px-2 text-xs text-gray-500 uppercase">
                      Or
                    </span>
                    <div className="flex-grow border-t border-gray-300"></div>
                  </div>

                  {!showEmailLogin ? (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowEmailLogin(true)}
                      className="w-full text-gray-700 font-semibold"
                    >
                      Log in with email and password
                    </Button>
                  ) : (
                    <form onSubmit={HandleSubmit}>
                      <div className="p-1">
                        <label className="block text-sm font-medium mb-1">
                          Email:
                        </label>
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full"
                          required
                        />
                      </div>
                      <div className="p-1">
                        <label className="block text-sm font-medium mb-1">
                          Password:
                        </label>
                        <div className="relative w-full">
                          <Input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full"
                            required
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            className="absolute right-1 top-1/2 -translate-y-1/2 h-auto p-1"
                            onClick={() => setShowPassword((prev) => !prev)}
                          >
                            {showPassword ? (
                              <Eye className="h-4 w-4" />
                            ) : (
                              <EyeOff className="h-4 w-4" />
                            )}
                          </Button>
                        </div>

                        <p className="text-gray-600 text-sm my-3 font-semibold">
                          Forgot your password?{" "}
                          <a
                            href={instagramPageLink}
                            className="text-emerald-600 underline"
                          >
                            contact us.
                          </a>
                        </p>
                      </div>

                      <Button
                        type="submit"
                        className="w-full mt-4 bg-emerald-600 hover:bg-emerald-500"
                      >
                        {isLoginLoading ? (
                          <>
                            <LoaderIcon className="animate-spin" />
                          </>
                        ) : (
                          <p>Login</p>
                        )}
                      </Button>
                    </form>
                  )}

                  <p className="text-sm text-gray-800 mt-10">
                    This site is protected by reCAPTCHA and the Google{" "}
                    <a
                      href="https://policies.google.com/privacy"
                      className="hover:underline text-emerald-600"
                    >
                      Privacy Policy
                    </a>{" "}
                    and{" "}
                    <a
                      href="https://policies.google.com/terms"
                      className="hover:underline text-emerald-600"
                    >
                      Terms of Service
                    </a>{" "}
                    apply.
                  </p>
                </TabsContent>

                {/* --- REGISTER TAB --- */}
                <TabsContent value="createAccount">
                  <ScrollArea className="h-[500px]">
                    <h2 className="text-xl my-2 font-bold text-center text-gray-800">
                      Sign up in seconds and get instant access to:
                    </h2>

                    {/* Features */}
                    <div className="flex justify-center">
                      <div className="bg-white rounded-md w-full max-w-md ">
                        <div className="grid grid-cols-2 gap-1">
                          <Feature
                            icon={
                              <CircuitBoardIcon className="text-emerald-600" />
                            }
                            text="200+ Schematics"
                          />

                          <Feature
                            icon={<RiRobot2Line className="text-emerald-600" />}
                            text="2000 AI Credits"
                          />
                          <Feature
                            icon={<Book className="text-emerald-600" />}
                            text="7 Exclusive eBooks"
                          />
                          <Feature
                            icon={
                              <CalculatorIcon className="text-emerald-600" />
                            }
                            text="Professional-grade tools & Formulas"
                          />
                          <Feature
                            icon={<MdUpdate className="text-emerald-600" />}
                            text="Regular Updates with New Circuits"
                          />
                          <Feature
                            icon={<IoSchool className="text-emerald-600" />}
                            text="Adaptive AI tutor"
                          />
                          <Feature
                            icon={<IoMdVideocam className="text-emerald-600" />}
                            text="3 hours on-demand video"
                          />
                          <Feature
                            icon={<Gift className="text-yellow-600" />}
                            text="Get Your Free Ebook in Your Inbox"
                          />
                        </div>
                      </div>
                    </div>

                    {link && (
                      <a
                        href="/"
                        className="text-emerald-700 underline text-[10px] md:text-[16px] text-center font-bold block mt-2"
                      >
                        Learn more & explore features
                      </a>
                    )}
                    {/* Payment Options */}
                    <div className="flex justify-center my-1 gap-4 items-center">
                      <Image
                        src={securePayment}
                        alt="secure payment"
                        className="w-[50px] h-[30px]"
                      />
                      <FaStripe className="text-indigo-500 text-3xl" />
                      <Image
                        src={mastercard}
                        alt="mastercard"
                        className="w-[30px] h-[20px]"
                      />
                      <RiVisaFill className="text-blue-700 text-3xl" />
                    </div>

                    {/* Google Signup Option */}
                    <div className="mt-4 p-1">
                      <Button
                        type="button"
                        onClick={handleGoogleAuth}
                        variant="outline"
                        className="w-full flex items-center justify-center gap-2 border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-2"
                      >
                        <FcGoogle className="text-red-500" />
                        Sign up with Google
                      </Button>
                    </div>

                    <div className="flex items-center my-4">
                      <div className="flex-grow border-t border-gray-300"></div>
                      <span className="px-2 text-xs text-gray-500 uppercase">
                        Or
                      </span>
                      <div className="flex-grow border-t border-gray-300"></div>
                    </div>

                    {!showEmailRegister ? (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowEmailRegister(true)}
                        className="w-full text-gray-700 font-semibold"
                      >
                        Sign up with email and password
                      </Button>
                    ) : (
                      <form onSubmit={handleSignUp}>
                        {" "}
                        <div className="p-1">
                          <label className="block text-sm font-medium mb-1">
                            Email:
                          </label>
                          <Input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full"
                            required
                          />
                        </div>
                        <div className="p-1">
                          <label className="block text-sm font-medium mb-1">
                            Password:
                          </label>
                          <div className="relative w-full">
                            <Input
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter your password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              className="w-full"
                              required
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              className="absolute right-1 top-1/2 -translate-y-1/2 h-auto p-1"
                              onClick={() => setShowPassword((prev) => !prev)}
                            >
                              {showPassword ? (
                                <Eye className="h-4 w-4" />
                              ) : (
                                <EyeOff className="h-4 w-4" />
                              )}
                            </Button>
                          </div>
                        </div>
                        {/* Confirmation du mot de passe */}
                        <div className="p-1">
                          <label className="block text-sm font-medium mb-1">
                            Confirm Password:
                          </label>
                          <div className="relative w-full">
                            <Input
                              type={showConfirmPassword ? "text" : "password"}
                              placeholder="Confirm your password"
                              value={confirmPassword}
                              onChange={(e) =>
                                setConfirmPassword(e.target.value)
                              }
                              className="w-full"
                              required
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              className="absolute right-1 top-1/2 -translate-y-1/2 h-auto p-1"
                              onClick={() =>
                                setShowConfirmPassword((prev) => !prev)
                              }
                            >
                              {showConfirmPassword ? (
                                <Eye className="h-4 w-4" />
                              ) : (
                                <EyeOff className="h-4 w-4" />
                              )}
                            </Button>
                          </div>

                          <p className="text-[8px] text-gray-600 my-1 font-semibold">
                            You can reset your password at anytime.
                          </p>
                        </div>
                        <Button
                          type="submit"
                          className="w-full mt-4 bg-emerald-600 hover:bg-emerald-500"
                        >
                          {isLoginLoading ? (
                            <>
                              <LoaderIcon className="animate-spin" />
                            </>
                          ) : (
                            <p>Sign up</p>
                          )}
                        </Button>
                      </form>
                    )}

                    <p className="text-[10px] text-gray-800 mt-10">
                      This site is protected by reCAPTCHA and the Google{" "}
                      <a
                        href="https://policies.google.com/privacy"
                        className="hover:underline text-emerald-600"
                      >
                        Privacy Policy
                      </a>{" "}
                      and{" "}
                      <a
                        href="https://policies.google.com/terms"
                        className="hover:underline text-emerald-600"
                      >
                        Terms of Service
                      </a>{" "}
                      apply.
                    </p>
                  </ScrollArea>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Feature({ icon, text }: any) {
  return (
    <div className="flex items-center gap-2 text-[10px] text-gray-700 md:text-sm font-semibold p-2 rounded border">
      {icon} <span>{text}</span>
    </div>
  );
}
