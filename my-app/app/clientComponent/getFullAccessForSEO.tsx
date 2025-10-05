"use client";
import React from "react";
import { useState, useEffect } from "react";
import { auth } from "../auth/firebase/config";
import { useRouter } from "next/navigation";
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
import { priceIdInitial } from "../constKey/constKey";

export default function GetFullAccessSEO() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repassword, setRePassword] = useState("");
  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(true);

  const { toast } = useToast();
  const navigate = useRouter();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const { isPro } = useAuth();
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      console.log(` urerr: ${user}`);
      if (user != null) {
        //router.replace("/auth/user");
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

    if (password == repassword) {
      setIsLoginLoading(true);
      try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        console.log({ res });
        setEmail("");
        setPassword("");
        // createCustomerId(email);
        sessionStorage.setItem("firstSignUp", "yes");
        router.replace("/auth/user");
      } catch (error) {
        console.log("your password length must be up 6 ");
        console.error(error);
        setIsLoginLoading(false);
        toast({
          variant: "destructive",
          title: `${error}`,
        });
      }
    } else {
      console.log("password must be identique!");
      toast({
        variant: "destructive",
        title: "password must be identique!",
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

      navigate.push("/auth/user");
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
        <div className="flex justify-end bg-yellow-600 w-full fixed bottom-0">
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
                    Let&apos;s go ({process.env.NEXT_PUBLIC_BUTTON_BUY_PRICE}
                    $)
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogTitle className="text-center text-[10px] md:text-sm">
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
                            <h2 className="text-2xl font-bold text-center">
                              Sign up in seconds and get instant access to:
                            </h2>

                            <div className="flex justify-center">
                              <div className="bg-white shadow-md rounded-md p-1 w-full max-w-md space-y-1">
                                <div className="flex items-center gap-2">
                                  <div>
                                    <div className="flex items-center gap-2 text-sm font-semibold">
                                      <CircuitBoardIcon className="text-emerald-600" />
                                      <span>100+ Schematics.</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm font-semibold">
                                      <MessageCircleCodeIcon className="text-emerald-600" />
                                      <span>AI Tutor.</span>
                                    </div>{" "}
                                    <div className="flex items-center gap-2 text-sm font-semibold">
                                      <RiRobot2Line className="text-emerald-600 size-[23px]" />
                                      <span>2000 AI credits.</span>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2 text-sm font-semibold">
                                      <Book className="text-emerald-600" />
                                      <span>7 eBooks.</span>
                                    </div>

                                    <div className="flex items-center gap-2 text-sm font-semibold">
                                      <CalculatorIcon className="text-emerald-600" />
                                      <span>
                                        More advanced calculations & formulas.
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm font-semibold">
                                      <MdUpdate className="text-emerald-600 size-[30px]" />
                                      <span>
                                        Regular updates with new circuit
                                        diagrams.
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <a
                              className="text-emerald-600 text-center underline  font-bold"
                              href="/"
                            >
                              learn more...
                            </a>
                            <div className="flex justify-center my-2">
                              <div className="flex items-center gap-4">
                                <Image
                                  src={securePayment}
                                  alt="secure payment"
                                  className="w-[50px] h-[30px]"
                                />
                                <FaStripe className="text-indigo-500 text-[30px]" />
                                <Image
                                  src={mastercard}
                                  alt="mastercard"
                                  className="w-[30px] h-[20px]"
                                />

                                <RiVisaFill className="text-blue-700 text-[30px]" />
                              </div>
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
            <div className="flex justify-end bg-yellow-600 w-full fixed bottom-0">
              <div className="flex items-center gap-2 p-2">
                <div className="grid gap-1">
                  <p className="text-white text-[10px] md:text-sm font-bold underline">
                    BUY LIFETIME ACCESS.
                  </p>
                  <p className=" text-[10px] md:text-sm text-gray-100">
                    Access to{" "}
                    <span className="text-emerald-500  font-bold">100+</span>
                    schematics,
                    <span className="text-emerald-500">AI tutor,</span>{" "}
                    <span className="text-emerald-500">ebooks</span> ,and more
                    advanced calculations.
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
