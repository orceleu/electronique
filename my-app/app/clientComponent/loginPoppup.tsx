"use client";
import { useI18n } from "@/app/i18n/client";
import { rich } from "@/app/i18n/translate";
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
  Activity,
  AudioWaveformIcon,
  Book,
  CalculatorIcon,
  CircuitBoard,
  CircuitBoardIcon,
  Eye,
  EyeOff,
  Gift,
  GiftIcon,
  LoaderIcon,
  LockIcon,
  MessageCircleCodeIcon,
  WavesIcon,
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
import { useRouter } from "next/navigation";
import { RiRobot2Line, RiVisaFill } from "react-icons/ri";
import { MdUpdate } from "react-icons/md";
import Image from "next/image";
import mastercard from "@/public/logo/mastercard.png";
import securePayment from "@/public/logo/securepayment.png";
import { FcCircuit, FcGoogle } from "react-icons/fc";
import { FaStripe, FaGoogle } from "react-icons/fa6";
import { IoSchool } from "react-icons/io5";
import { IoMdVideocam } from "react-icons/io";
import { PiOpenAiLogo } from "react-icons/pi";
import { trackMetaEvent } from "../lib/meta-tracking";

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
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // États pour afficher/masquer les formulaires email/password à la demande
  const [showEmailLogin, setShowEmailLogin] = useState(false);
  const [showEmailRegister, setShowEmailRegister] = useState(false);

  const { toast } = useToast();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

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
          trackMetaEvent(
            "CompleteRegistration",
            { status: "completed" },
            {
              email: resUser.email,
              phone: resUser.phoneNumber,
              externalId: resUser.uid,
            },
          );
          sessionStorage.setItem("firstSignUp", "yes");

          router.push("/overview");
          /*  selectPlan(
            priceIdInitial ? priceIdInitial : "",
            resUser.email,
            resUser.uid,
            2000,
            false,
          );*/
        } else {
          router.push("/overview");
        }
        setIsLoginLoading(false);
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
        title: t("Passwords do not match."),
      });
      return;
    }

    setIsLoginLoading(true);
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      console.log({ res });
      if (res) {
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        trackMetaEvent(
          "CompleteRegistration",
          { status: "completed" },
          {
            email: res.user.email,
            phone: res.user.phoneNumber,
            externalId: res.user.uid,
          },
        );
        //  sendEmail(email, welcomeEmail, "Welcome to CircuitSkill!");
        sessionStorage.setItem("firstSignUp", "yes");

        router.push("/overview");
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

      router.push("/overview");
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
      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant={variante ? "default" : "outline"}
            size="sm"
            className={`${text_color} ${bg_color} ${hover_color} font-bold w-full`}
          >
            {btn_text}
            {isSeo && (
              <span data-nosnippet>
                ({process.env.NEXT_PUBLIC_BUTTON_BUY_PRICE}$)
              </span>
            )}
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>
            <Image
              src={logo}
              alt={t("Circuitskills logo")}
              title={t("circuitskills logo")}
              className="size-[30px] md:size-[40px] mx-auto rounded-full"
              priority
            />{" "}
          </DialogTitle>
          <div>
            <div className="w-full bg-white ">
              <Tabs defaultValue="createAccount" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">{t("Login")}</TabsTrigger>
                  <TabsTrigger value="createAccount">
                    {t("Register")}
                  </TabsTrigger>
                </TabsList>

                {/* --- LOGIN TAB --- */}
                <TabsContent value="login">
                  <h2 className="text-2xl font-bold text-center text-gray-700 mb-4">
                    {t("Welcome back!")}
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
                      {t("Sign in with Google")}
                    </Button>
                  </div>

                  <div className="flex items-center my-4">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="px-2 text-xs text-gray-500 uppercase">
                      {t("Or")}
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
                      {t("Log in with email and password")}
                    </Button>
                  ) : (
                    <form onSubmit={HandleSubmit}>
                      <div className="p-1">
                        <label className="block text-sm font-medium mb-1">
                          {t("Email:")}
                        </label>
                        <Input
                          type="email"
                          placeholder={t("Enter your email")}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full"
                          required
                        />
                      </div>
                      <div className="p-1">
                        <label className="block text-sm font-medium mb-1">
                          {t("Password:")}
                        </label>
                        <div className="relative w-full">
                          <Input
                            type={showPassword ? "text" : "password"}
                            placeholder={t("Enter your password")}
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
                          {rich(t("Forgot your password? <0>contact us.</0>"), [
                            (c) => (
                              <a
                                href={instagramPageLink}
                                className="text-emerald-600 underline"
                              >
                                {c}
                              </a>
                            ),
                          ])}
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
                          <p>{t("Login")}</p>
                        )}
                      </Button>
                    </form>
                  )}

                  <p className="text-sm text-gray-800 mt-10">
                    {rich(
                      t(
                        "This site is protected by reCAPTCHA and the Google <0>Privacy Policy</0> and <1>Terms of Service</1> apply.",
                      ),
                      [
                        (c) => (
                          <a
                            href="https://policies.google.com/privacy"
                            className="hover:underline text-emerald-600"
                          >
                            {c}
                          </a>
                        ),
                        (c) => (
                          <a
                            href="https://policies.google.com/terms"
                            className="hover:underline text-emerald-600"
                          >
                            {c}
                          </a>
                        ),
                      ],
                    )}
                  </p>
                </TabsContent>

                {/* --- REGISTER TAB --- */}
                <TabsContent value="createAccount">
                  <ScrollArea className="h-[450px]">
                    <h2 className="text-xl my-2 font-bold text-center text-gray-800">
                      {t("Sign up in seconds and get instant access to:")}
                    </h2>

                    {/* Features */}
                    <div className="flex justify-center">
                      <div className="bg-white rounded-md w-full max-w-md ">
                        <div className="grid grid-cols-2 gap-1">
                          <Feature
                            icon={
                              <MdUpdate className="text-emerald-600 size-6 " />
                            }
                            text={t("Future update & regular schematics")}
                          />
                          <Feature
                            icon={<Activity className="text-emerald-600" />}
                            text={t("Simulators for Circuit Testing")}
                          />
                          <Feature
                            icon={
                              <RiRobot2Line className="text-emerald-600 size-5" />
                            }
                            text={t("AI Electronics Tutor")}
                          />
                          <Feature
                            icon={<CircuitBoard className="text-emerald-600" />}
                            text={t("200+ Schematics and Projects")}
                          />{" "}
                          <Feature
                            icon={
                              <IoMdVideocam className="text-emerald-600 size-6" />
                            }
                            text={t("3+ Hours of On-Demand Video Lessons")}
                          />
                          <Feature
                            icon={<Book className="text-emerald-600" />}
                            text={t("6 Exclusive eBooks")}
                          />
                        </div>
                      </div>
                    </div>

                    {link && (
                      <a
                        href="/"
                        className="text-emerald-700 underline text-[10px] md:text-[16px] text-center font-bold block mt-2"
                      >
                        {t("Learn more & explore features")}
                      </a>
                    )}
                    {/* Payment Options */}
                    <div className="flex justify-center my-1 gap-4 items-center">
                      <LockIcon className="size-5 text-gray-700" />
                      <FaStripe className="text-indigo-500 text-3xl" />
                      <Image
                        src={mastercard}
                        alt={t("mastercard")}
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
                        {t("Sign up with Google")}
                      </Button>
                    </div>

                    <div className="flex items-center my-4">
                      <div className="flex-grow border-t border-gray-300"></div>
                      <span className="px-2 text-xs text-gray-500 uppercase">
                        {t("Or")}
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
                        {t("Sign up with email and password")}
                      </Button>
                    ) : (
                      <form onSubmit={handleSignUp}>
                        {" "}
                        <div className="p-1">
                          <label className="block text-sm font-medium mb-1">
                            {t("Email:")}
                          </label>
                          <Input
                            type="email"
                            placeholder={t("Enter your email")}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full"
                            required
                          />
                        </div>
                        <div className="p-1">
                          <label className="block text-sm font-medium mb-1">
                            {t("Password:")}
                          </label>
                          <div className="relative w-full">
                            <Input
                              type={showPassword ? "text" : "password"}
                              placeholder={t("Enter your password")}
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
                            {t("Confirm Password:")}
                          </label>
                          <div className="relative w-full">
                            <Input
                              type={showConfirmPassword ? "text" : "password"}
                              placeholder={t("Confirm your password")}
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
                            {t("You can reset your password at anytime.")}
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
                            <p>{t("Sign up")}</p>
                          )}
                        </Button>
                      </form>
                    )}

                    <p className="text-[10px] text-gray-800 mt-10">
                      {rich(
                        t(
                          "This site is protected by reCAPTCHA and the Google <0>Privacy Policy</0> and <1>Terms of Service</1> apply.",
                        ),
                        [
                          (c) => (
                            <a
                              href="https://policies.google.com/privacy"
                              className="hover:underline text-emerald-600"
                            >
                              {c}
                            </a>
                          ),
                          (c) => (
                            <a
                              href="https://policies.google.com/terms"
                              className="hover:underline text-emerald-600"
                            >
                              {c}
                            </a>
                          ),
                        ],
                      )}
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
  const { t } = useI18n();
  return (
    <div className="flex items-center h-[50px] gap-2 text-[10px] text-gray-700 md:text-sm font-semibold p-2 rounded-xl border">
      {icon} <span>{text}</span>
    </div>
  );
}
