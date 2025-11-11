"use client";
import React from "react";
import { useState, useEffect } from "react";
import { auth } from "../auth/firebase/config";
import { usePathname, useRouter } from "next/navigation";
import { useToast } from "@/components/hooks/use-toast";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  User,
} from "firebase/auth";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Book,
  CalculatorIcon,
  CircuitBoardIcon,
  Eye,
  EyeOff,
  LoaderIcon,
  MessageCircleCodeIcon,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { RiRobot2Line, RiVisaFill } from "react-icons/ri";
import { MdUpdate } from "react-icons/md";
import { FaStripe } from "react-icons/fa6";
import mastercard from "@/public/logo/mastercard.png";
import securePayment from "@/public/logo/securepayment.png";
import Image from "next/image";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAuth } from "../auth/context/AuthContext";
import axios from "axios";
import { priceIdInitial, welcomeEmail } from "../constKey/constKey";
import { sendEmail } from "../auth/function/sendEmail";

export default function GetFullAccessSEO() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repassword, setRePassword] = useState("");
  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(true);
  const { toast } = useToast();
  const pathname = usePathname();
  const navigate = useRouter();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const { isPro } = useAuth();
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      console.log(` urerr: ${user}`);
      if (user != null) {
        router.replace(pathname);
        console.log(currentUser?.email);
      }
    });
    return () => unsubscribe();
  }, [user]);
  async function selectPlan(
    price_id: string,
    stripeCustomerEmail: string | null,
    userId: string | null,
    credit: number,
    isUpdate: boolean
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

  const handleSignUp = async (e: any) => {
    e.preventDefault();
    console.log({ email, password });

    setIsLoginLoading(true);
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      console.log({ res });
      if (res) {
        setEmail("");
        setPassword("");
        // createCustomerId(email);
        // sessionStorage.setItem("firstSignUp", "yes");
        sendEmail(email, welcomeEmail);

        if (priceIdInitial) {
          selectPlan(priceIdInitial, res.user.email, res.user.uid, 2000, false);
        } else {
          console.log("undefined");
        }

        router.replace(pathname);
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
        password
      );
      console.log(userCresidential.user);

      navigate.push(pathname);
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
    <>
      {!user ? (
        <div className="flex justify-end bg-yellow-600 w-full fixed top-[62px]">
          <div className="flex items-center gap-2 p-2">
            <div className="grid gap-1">
              <p className="text-white text-[10px] md:text-sm font-bold underline">
                WANT TO MASTER ELECTRONICS?
              </p>
              <p className=" text-[10px] md:text-sm text-gray-100">
                Access to{" "}
                <span className="text-emerald-600  font-bold bg-gray-50 rounded">
                  100+
                </span>{" "}
                schematics,
                <span className="text-emerald-600  font-bold bg-gray-50 rounded">
                  AI tutor
                </span>
                ,
                <span className="text-emerald-600  font-bold bg-gray-50 rounded">
                  Ebooks
                </span>
                ,and more advanced
                <span className="text-emerald-600  font-bold bg-gray-50 rounded">
                  Calculations.
                </span>
                <br />
                <a className="text-white underline  font-bold" href="/">
                  learn more...
                </a>
              </p>
            </div>
            <Separator orientation="vertical" />
            <div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-emerald-600 font-bold"
                  >
                    {" "}
                    Join CircuitSkills Now (
                    {process.env.NEXT_PUBLIC_BUTTON_BUY_PRICE}
                    $)
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogTitle className="text-center ">
                    get access{" "}
                  </DialogTitle>
                  <div>
                    <div className="w-full   bg-white ">
                      <Tabs defaultValue="createAccount" className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                          <TabsTrigger value="login">Login</TabsTrigger>
                          <TabsTrigger value="createAccount">
                            Register
                          </TabsTrigger>
                        </TabsList>
                        <TabsContent value="login" className="p-6 space-y-4">
                          <h2 className="text-2xl font-bold text-center">
                            Welcome back!
                          </h2>

                          <form className=" space-y-2" onSubmit={HandleSubmit}>
                            <div className="p-2">
                              <label className="block text-sm font-medium mb-1">
                                Email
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
                            <div className="p-2">
                              <label className="block text-sm font-medium mb-1">
                                Password
                              </label>
                              <Input
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full"
                                required
                              />
                            </div>

                            <Button
                              type="submit"
                              className="w-full mt-4 bg-gray-600 hover:bg-gray-500"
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
                        </TabsContent>
                        <TabsContent
                          value="createAccount"
                          className="p-6 space-y-4"
                        >
                          <ScrollArea className="h-[500px]">
                            <h2 className="text-2xl font-bold text-center text-gray-800">
                              Sign up in seconds and get instant access to:
                            </h2>

                            {/* Features */}
                            <div className="flex justify-center">
                              <div className="bg-white shadow-md rounded-md p-3 w-full max-w-md space-y-2">
                                <div className="grid grid-cols-2 gap-1 md:gap-3">
                                  <Feature
                                    icon={
                                      <CircuitBoardIcon className="text-emerald-600" />
                                    }
                                    text="100+ Ready-to-use Schematics"
                                  />
                                  <Feature
                                    icon={
                                      <MessageCircleCodeIcon className="text-emerald-600" />
                                    }
                                    text="AI Tutor Assistance"
                                  />
                                  <Feature
                                    icon={
                                      <RiRobot2Line className="text-emerald-600" />
                                    }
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
                                    text="Advanced Calculations & Formulas"
                                  />
                                  <Feature
                                    icon={
                                      <MdUpdate className="text-emerald-600" />
                                    }
                                    text="Regular Updates with New Circuits"
                                  />
                                </div>
                              </div>
                            </div>

                            <a
                              href="/"
                              className="text-emerald-700 underline text-center font-bold block mt-2"
                            >
                              Learn more & explore features
                            </a>

                            {/* Payment Options */}
                            <div className="flex justify-center my-3 gap-4 items-center">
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

                            <form
                              className=" space-y-4"
                              onSubmit={handleSignUp}
                            >
                              {" "}
                              <div className="p-2">
                                <label className="block text-sm font-medium mb-1">
                                  Email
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
                              <div className="p-2">
                                <label className="block text-sm font-medium mb-1">
                                  Password
                                </label>
                                <div className="relative w-full">
                                  <Input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) =>
                                      setPassword(e.target.value)
                                    }
                                    className="w-full"
                                    required
                                  />
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    className="absolute right-1 top-1/2 -translate-y-1/2 h-auto p-1"
                                    onClick={() =>
                                      setShowPassword((prev) => !prev)
                                    }
                                  >
                                    {showPassword ? (
                                      <Eye className="h-4 w-4" />
                                    ) : (
                                      <EyeOff className="h-4 w-4" />
                                    )}
                                  </Button>
                                </div>

                                <p className="text-sm text-gray-600 my-3 font-semibold">
                                  You can reset your password at anytime.
                                </p>
                              </div>
                              <Button
                                type="submit"
                                className="w-full mt-4 bg-gray-600 hover:bg-gray-500"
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
                            <br />
                            <br />
                          </ScrollArea>
                        </TabsContent>
                      </Tabs>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              <p className="text-center text-[10px] md:text-sm text-gray-300 line-through">
                Get full access(22$)
              </p>
              <p className="text-center text-[10px] md:text-sm text-gray-300">
                Limited time offer.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <>
          {!isPro && (
            <div className="flex justify-end bg-yellow-600 w-full fixed top-16">
              <div className="flex items-center gap-2 p-2">
                <div className="grid gap-1">
                  <p className="text-white text-[10px] md:text-sm font-bold underline">
                    BUY LIFETIME ACCESS.
                  </p>
                  <p className=" text-[10px] md:text-sm text-gray-100">
                    Access to{" "}
                    <span className="text-emerald-600  font-bold bg-gray-50 rounded">
                      100+
                    </span>{" "}
                    schematics,
                    <span className="text-emerald-600  font-bold bg-gray-50 rounded">
                      AI tutor
                    </span>{" "}
                    ,
                    <span className="text-emerald-600  font-bold bg-gray-50 rounded">
                      Ebooks
                    </span>{" "}
                    ,and more advanced{" "}
                    <span className="text-emerald-600  font-bold bg-gray-50 rounded">
                      Calculations.
                    </span>
                  </p>
                </div>
                <Separator orientation="vertical" />
                <div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="font-bold text-emerald-600"
                    onClick={() => {
                      if (priceIdInitial) {
                        selectPlan(
                          priceIdInitial,
                          user.email,
                          user.uid,
                          2000,
                          false
                        );
                      } else {
                        console.log("undefined");
                      }
                    }}
                  >
                    Get full access({process.env.NEXT_PUBLIC_BUTTON_BUY_PRICE}$)
                  </Button>
                  <p className="text-center text-[10px] md:text-sm text-gray-300 line-through">
                    Get full access(22$)
                  </p>
                  <p className="text-center text-[10px] md:text-sm text-gray-300">
                    Limited time offer.
                  </p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}
function Feature({ icon, text }: any) {
  return (
    <div className="flex items-center gap-2 text-[10px] md:text-sm font-semibold p-2 rounded bg-emerald-50 hover:bg-emerald-100 transition-colors">
      {icon} <span>{text}</span>
    </div>
  );
}
